import { useEffect, useMemo, useState } from "react";
import { RefreshCcw } from "lucide-react";
import "./App.css";
import { AppHeader } from "./components/AppHeader";
import { DashboardWorkspace } from "./components/DashboardWorkspace";
import { MetricsGrid } from "./components/MetricsGrid";
import { EXAM_DATE, useCountdown } from "./hooks/useCountdown";
import { normalizeStatus, type ViewMode } from "./lib/constants";
import { requestJson } from "./lib/api";
import { openPrintWindow, printStudyMaterials, type PrintableStudyItem } from "./lib/printMaterials";
import { emptyProgress, needsReview, reviewConfidenceLimit } from "./lib/progress";
import { parseTopicHash, parseTopicRoute } from "./lib/routes";
import type { AppState, ProgressPatch, ProgressTopic, QuestionLog, QuestionStudy, TopicRow } from "./types";

function DashboardApp() {
  const [state, setState] = useState<AppState | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<ViewMode>("topics");
  const [routeTopicId, setRouteTopicId] = useState<number | null>(() => parseTopicRoute().topicId);
  const [routeFilePath, setRouteFilePath] = useState<string | null>(() => parseTopicRoute().filePath);
  const [selectedTopicId, setSelectedTopicId] = useState<number | null>(null);
  const [agentFilter, setAgentFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [reviewFilter, setReviewFilter] = useState(false);
  const [noReviewFilter, setNoReviewFilter] = useState(false);
  const [search, setSearch] = useState("");
  const [studyDraft, setStudyDraft] = useState("");
  const [questionStudy, setQuestionStudy] = useState<QuestionStudy | null>(null);
  const [questionLog, setQuestionLog] = useState<QuestionLog | null>(null);
  const [savingId, setSavingId] = useState<number | null>(null);
  const [isStudyBusy, setIsStudyBusy] = useState(false);
  const [isStudySaving, setIsStudySaving] = useState(false);
  const [isLogBusy, setIsLogBusy] = useState(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [isPrinting, setIsPrinting] = useState(false);

  const countdown = useCountdown(EXAM_DATE);

  const loadState = async () => {
    setError(null);
    const nextState = await requestJson<AppState>("/api/state");
    setState(nextState);
    setSelectedTopicId((cur) => cur ?? parseTopicHash() ?? nextState.topicsConfig.topics[0]?.id ?? null);
  };

  const loadQuestionLog = async (topicId: number) => {
    setIsLogBusy(true);
    setError(null);
    try {
      setQuestionLog(await requestJson<QuestionLog>(`/api/question-logs/${topicId}`));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Nepodařilo se načíst agent log");
    } finally {
      setIsLogBusy(false);
    }
  };

  const loadQuestionStudy = async (topicId: number) => {
    setIsStudyBusy(true);
    setError(null);
    try {
      setQuestionStudy(await requestJson<QuestionStudy>(`/api/question-study/${topicId}`));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Nepodařilo se načíst studijní podklad");
    } finally {
      setIsStudyBusy(false);
    }
  };

  useEffect(() => {
    loadState().catch((err: unknown) => setError(err instanceof Error ? err.message : "Nepodařilo se načíst data"));
  }, []);

  useEffect(() => {
    const syncRoute = () => {
      const route = parseTopicRoute();
      setRouteTopicId(route.topicId);
      setRouteFilePath(route.filePath);
    };
    window.addEventListener("hashchange", syncRoute);
    return () => window.removeEventListener("hashchange", syncRoute);
  }, []);

  useEffect(() => {
    if (routeTopicId) setSelectedTopicId(routeTopicId);
  }, [routeTopicId]);

  const agentBySlug = useMemo(() => new Map(state?.topicsConfig.agents.map((a) => [a.slug, a]) ?? []), [state]);
  const progressById = useMemo(() => new Map(state?.progress.topics.map((t) => [t.id, t]) ?? []), [state]);
  const materialByAgent = useMemo(() => new Map(state?.materialStats.map((s) => [s.agentSlug, s]) ?? []), [state]);

  const topics = useMemo<TopicRow[]>(() => {
    if (!state) return [];
    return state.topicsConfig.topics.map((topic) => ({
      ...topic,
      agent: agentBySlug.get(topic.primaryAgent),
      progress: progressById.get(topic.id) ?? emptyProgress(topic.id, topic.primaryAgent),
      material: materialByAgent.get(topic.primaryAgent),
    }));
  }, [agentBySlug, materialByAgent, progressById, state]);

  const reviewTopics = useMemo(() => topics.filter(needsReview).sort((a, b) => a.progress.confidence - b.progress.confidence || a.id - b.id), [topics]);

  const visibleTopics = useMemo(() => {
    const needle = search.trim().toLowerCase();
    const source = reviewFilter ? reviewTopics : topics;
    return source.filter((t) => {
      const matchesSearch = !needle || `${t.id} ${t.title} ${t.primaryAgent}`.toLowerCase().includes(needle);
      const matchesAgent = agentFilter === "all" || t.primaryAgent === agentFilter;
      const matchesStatus = statusFilter === "all" || normalizeStatus(t.progress.status) === statusFilter;
      const matchesNoReview = !noReviewFilter || t.progress.repetitions === 0;
      return matchesSearch && matchesAgent && matchesStatus && matchesNoReview;
    });
  }, [agentFilter, noReviewFilter, reviewFilter, reviewTopics, search, statusFilter, topics]);

  const selectedTopic = useMemo(() => topics.find((t) => t.id === selectedTopicId) ?? topics[0], [selectedTopicId, topics]);
  const isTopicPage = Boolean(routeTopicId && selectedTopic?.id === routeTopicId);

  const primaryAgents = state?.topicsConfig.agents.filter((a) => a.examRole === "primary") ?? [];
  const supportAgents = state?.topicsConfig.agents.filter((a) => a.examRole === "support") ?? [];
  const studiedCount = topics.filter((t) => normalizeStatus(t.progress.status) !== "todo" || t.progress.repetitions > 0).length;
  const highConfidenceCount = topics.filter((t) => t.progress.confidence >= 4).length;
  const lowConfidenceCount = topics.filter((t) => t.progress.confidence <= 1).length;
  const noReviewCount = topics.filter((t) => t.progress.repetitions === 0).length;
  const averageConfidence = topics.length ? topics.reduce((sum, t) => sum + t.progress.confidence, 0) / topics.length : 0;

  const selectedTopicKey = selectedTopic?.id;

  useEffect(() => {
    setQuestionStudy(null);
    setQuestionLog(null);
    if (!selectedTopicKey) return;
    loadQuestionStudy(selectedTopicKey);
    loadQuestionLog(selectedTopicKey);
  }, [selectedTopicKey]);

  useEffect(() => {
    setStudyDraft(questionStudy?.content ?? "");
  }, [questionStudy?.content, questionStudy?.topicId]);

  const replaceProgressTopic = (nextTopic: ProgressTopic, lastUpdated: string) => {
    setState((cur) => {
      if (!cur) return cur;
      return {
        ...cur,
        progress: {
          ...cur.progress,
          lastUpdated,
          topics: cur.progress.topics.map((t) => (t.id === nextTopic.id ? nextTopic : t)),
        },
      };
    });
  };

  const patchTopic = async (id: number, patch: ProgressPatch) => {
    setSavingId(id);
    setError(null);
    try {
      const result = await requestJson<{ topic: ProgressTopic; lastUpdated: string }>(`/api/progress/topics/${id}`, {
        method: "PATCH",
        body: JSON.stringify(patch),
      });
      replaceProgressTopic(result.topic, result.lastUpdated);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Nepodařilo se uložit změnu");
    } finally {
      setSavingId(null);
    }
  };

  const reviewTopic = async () => {
    if (!selectedTopic) return;
    setSavingId(selectedTopic.id);
    setError(null);
    try {
      const result = await requestJson<{ topic: ProgressTopic; lastUpdated: string }>(`/api/progress/topics/${selectedTopic.id}/review`, {
        method: "POST",
        body: JSON.stringify({ confidence: selectedTopic.progress.confidence }),
      });
      replaceProgressTopic(result.topic, result.lastUpdated);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Nepodařilo se zapsat review");
    } finally {
      setSavingId(null);
    }
  };

  const saveQuestionStudy = async () => {
    if (!selectedTopic) return;
    setIsStudySaving(true);
    setError(null);
    try {
      const result = await requestJson<QuestionStudy>(`/api/question-study/${selectedTopic.id}`, {
        method: "PUT",
        body: JSON.stringify({ content: studyDraft }),
      });
      setQuestionStudy(result);
      setStudyDraft(result.content);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Nepodařilo se uložit studijní podklad");
      throw err;
    } finally {
      setIsStudySaving(false);
    }
  };

  const loadPrintableTopic = async (topic: TopicRow, includeAgentEntries: boolean): Promise<PrintableStudyItem> => {
    const [study, log] = await Promise.all([
      requestJson<QuestionStudy>(`/api/question-study/${topic.id}`),
      includeAgentEntries ? requestJson<QuestionLog>(`/api/question-logs/${topic.id}`) : Promise.resolve(null),
    ]);
    return { topic, studyContent: study.content, studyPath: study.path, agentLogContent: log?.content, agentLogPath: log?.path };
  };

  const printSingleTopic = async (includeAgentEntries: boolean) => {
    if (!selectedTopic) return;
    setError(null);
    try {
      printStudyMaterials(
        [
          {
            topic: selectedTopic,
            studyContent: studyDraft,
            studyPath: questionStudy?.path,
            agentLogContent: includeAgentEntries ? questionLog?.content : undefined,
            agentLogPath: includeAgentEntries ? questionLog?.path : undefined,
          },
        ],
        includeAgentEntries,
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Nepodařilo se připravit tisk");
    }
  };

  const printMultipleTopics = async (topicIds: number[], includeAgentEntries: boolean) => {
    const selectedTopics = topicIds.map((topicId) => topics.find((topic) => topic.id === topicId)).filter((topic): topic is TopicRow => Boolean(topic));
    if (!selectedTopics.length) return;
    const printWindow = openPrintWindow();
    if (!printWindow) return;
    setIsPrinting(true);
    setError(null);
    try {
      const items = await Promise.all(selectedTopics.map((topic) => loadPrintableTopic(topic, includeAgentEntries)));
      printStudyMaterials(items, includeAgentEntries, printWindow);
      setIsPrintModalOpen(false);
    } catch (err) {
      printWindow.close();
      setError(err instanceof Error ? err.message : "Nepodařilo se připravit hromadný tisk");
    } finally {
      setIsPrinting(false);
    }
  };

  const openTopicPage = (topicId: number) => {
    setSelectedTopicId(topicId);
    window.location.hash = `/topic/${topicId}`;
  };

  const openRandomWeakTopic = () => {
    if (!reviewTopics.length) return;
    const randomTopic = reviewTopics[Math.floor(Math.random() * reviewTopics.length)];
    openTopicPage(randomTopic.id);
  };

  const closeTopicPage = () => {
    window.history.pushState("", document.title, window.location.pathname + window.location.search);
    setRouteTopicId(null);
    setRouteFilePath(null);
  };

  const closeSourceFile = () => {
    if (!selectedTopic) return;
    window.location.hash = `/topic/${selectedTopic.id}`;
    setRouteFilePath(null);
  };

  const selectView = (nextView: ViewMode) => {
    closeTopicPage();
    setView(nextView);
  };

  if (!state) {
    return (
      <main className="loading-screen">
        <RefreshCcw aria-hidden="true" />
        <h1>SZZ Progress</h1>
        <p>{error ?? "Načítám data z workspace"}</p>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <AppHeader specialization={state.topicsConfig.examModel.specialization} progressPath={state.paths.progress} countdown={countdown} onRefresh={loadState} />

      {error && <div className="error-bar">{error}</div>}

      <MetricsGrid
        studiedCount={studiedCount}
        totalCount={topics.length}
        highConfidenceCount={highConfidenceCount}
        reviewCount={reviewTopics.length}
        averageConfidence={averageConfidence}
        lowConfidenceCount={lowConfidenceCount}
      />

      <DashboardWorkspace
        isTopicPage={isTopicPage}
        routeFilePath={routeFilePath}
        view={view}
        setView={selectView}
        search={search}
        setSearch={setSearch}
        agentFilter={agentFilter}
        setAgentFilter={setAgentFilter}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        reviewFilter={reviewFilter}
        setReviewFilter={setReviewFilter}
        noReviewFilter={noReviewFilter}
        setNoReviewFilter={setNoReviewFilter}
        reviewCount={reviewTopics.length}
        reviewConfidenceLimit={reviewConfidenceLimit}
        noReviewCount={noReviewCount}
        onRandomWeakTopic={openRandomWeakTopic}
        onOpenPrintModal={() => setIsPrintModalOpen(true)}
        primaryAgents={primaryAgents}
        supportAgents={supportAgents}
        topics={topics}
        visibleTopics={visibleTopics}
        selectedTopic={selectedTopic}
        materialByAgent={materialByAgent}
        onSelectTopic={openTopicPage}
        onSelectAgent={(slug) => {
          setAgentFilter(slug);
          setView("topics");
        }}
        onCloseTopicPage={closeTopicPage}
        onCloseSourceFile={closeSourceFile}
        patchTopic={patchTopic}
        reviewTopic={reviewTopic}
        savingId={savingId}
        studyDraft={studyDraft}
        setStudyDraft={setStudyDraft}
        saveQuestionStudy={saveQuestionStudy}
        questionStudy={questionStudy}
        isStudyBusy={isStudyBusy}
        isStudySaving={isStudySaving}
        onRefreshStudy={loadQuestionStudy}
        questionLog={questionLog}
        isLogBusy={isLogBusy}
        onRefreshLog={loadQuestionLog}
        onPrintSingle={printSingleTopic}
        isPrintModalOpen={isPrintModalOpen}
        isPrinting={isPrinting}
        onClosePrintModal={() => setIsPrintModalOpen(false)}
        onPrintMultiple={printMultipleTopics}
        questionsPath={state.paths.questions}
      />
    </main>
  );
}

function App() {
  return <DashboardApp />;
}

export default App;
