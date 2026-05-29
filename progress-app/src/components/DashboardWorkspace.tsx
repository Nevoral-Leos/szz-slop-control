import { AgentBoard } from "./AgentBoard";
import { FileViewer } from "./FileViewer";
import { PrintTopicsModal } from "./PrintTopicsModal";
import { Sidebar } from "./Sidebar";
import { TopicDetail } from "./topic-detail/TopicDetail";
import { TopicTable } from "./TopicTable";
import type { ViewMode } from "../lib/constants";
import type { AppState, ProgressPatch, QuestionLog, QuestionStudy, TopicRow } from "../types";

interface DashboardWorkspaceProps {
  isTopicPage: boolean;
  routeFilePath: string | null;
  view: ViewMode;
  setView: (view: ViewMode) => void;
  search: string;
  setSearch: (value: string) => void;
  agentFilter: string;
  setAgentFilter: (value: string) => void;
  statusFilter: string;
  setStatusFilter: (value: string) => void;
  reviewFilter: boolean;
  setReviewFilter: (value: boolean) => void;
  noReviewFilter: boolean;
  setNoReviewFilter: (value: boolean) => void;
  reviewCount: number;
  reviewConfidenceLimit: number;
  noReviewCount: number;
  onRandomWeakTopic: () => void;
  onOpenPrintModal: () => void;
  primaryAgents: AppState["topicsConfig"]["agents"];
  supportAgents: AppState["topicsConfig"]["agents"];
  topics: TopicRow[];
  visibleTopics: TopicRow[];
  selectedTopic: TopicRow | undefined;
  materialByAgent: Map<string, AppState["materialStats"][number]>;
  onSelectTopic: (topicId: number) => void;
  onSelectAgent: (slug: string) => void;
  onCloseTopicPage: () => void;
  onCloseSourceFile: () => void;
  patchTopic: (id: number, patch: ProgressPatch) => Promise<void>;
  reviewTopic: () => Promise<void>;
  savingId: number | null;
  studyDraft: string;
  setStudyDraft: (value: string) => void;
  saveQuestionStudy: () => Promise<void>;
  questionStudy: QuestionStudy | null;
  isStudyBusy: boolean;
  isStudySaving: boolean;
  onRefreshStudy: (topicId: number) => void;
  questionLog: QuestionLog | null;
  isLogBusy: boolean;
  onRefreshLog: (topicId: number) => void;
  onPrintSingle: (includeAgentEntries: boolean) => void;
  isPrintModalOpen: boolean;
  isPrinting: boolean;
  onClosePrintModal: () => void;
  onPrintMultiple: (topicIds: number[], includeAgentEntries: boolean) => void;
  questionsPath: string;
}

function workspaceClassName(isTopicPage: boolean, routeFilePath: string | null) {
  if (!isTopicPage) return "workspace-grid";
  return routeFilePath ? "workspace-grid topic-page-open topic-source-open" : "workspace-grid topic-page-open";
}

export function DashboardWorkspace({
  isTopicPage,
  routeFilePath,
  view,
  setView,
  search,
  setSearch,
  agentFilter,
  setAgentFilter,
  statusFilter,
  setStatusFilter,
  reviewFilter,
  setReviewFilter,
  noReviewFilter,
  setNoReviewFilter,
  reviewCount,
  reviewConfidenceLimit,
  noReviewCount,
  onRandomWeakTopic,
  onOpenPrintModal,
  primaryAgents,
  supportAgents,
  topics,
  visibleTopics,
  selectedTopic,
  materialByAgent,
  onSelectTopic,
  onSelectAgent,
  onCloseTopicPage,
  onCloseSourceFile,
  patchTopic,
  reviewTopic,
  savingId,
  studyDraft,
  setStudyDraft,
  saveQuestionStudy,
  questionStudy,
  isStudyBusy,
  isStudySaving,
  onRefreshStudy,
  questionLog,
  isLogBusy,
  onRefreshLog,
  onPrintSingle,
  isPrintModalOpen,
  isPrinting,
  onClosePrintModal,
  onPrintMultiple,
  questionsPath,
}: DashboardWorkspaceProps) {
  return (
    <div className={workspaceClassName(isTopicPage, routeFilePath)}>
      {!isTopicPage && (
        <Sidebar
          view={view}
          setView={setView}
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
          reviewCount={reviewCount}
          reviewConfidenceLimit={reviewConfidenceLimit}
          noReviewCount={noReviewCount}
          onRandomWeakTopic={onRandomWeakTopic}
          onOpenPrintModal={onOpenPrintModal}
          primaryAgents={primaryAgents}
          topics={topics}
          materialByAgent={materialByAgent}
        />
      )}

      {!isTopicPage && (
        <section className="main-panel">
          {view === "agents" ? (
            <AgentBoard
              primaryAgents={primaryAgents}
              supportAgents={supportAgents}
              topics={topics}
              materialByAgent={materialByAgent}
              onSelectAgent={onSelectAgent}
            />
          ) : (
            <TopicTable topics={visibleTopics} selectedTopicId={selectedTopic?.id ?? null} onSelectTopic={onSelectTopic} />
          )}
        </section>
      )}

      <aside className={isTopicPage ? "detail-panel topic-page-panel" : "detail-panel"}>
        {selectedTopic && (
          <TopicDetail
            selectedTopic={selectedTopic}
            isTopicPage={isTopicPage}
            closeTopicPage={onCloseTopicPage}
            patchTopic={patchTopic}
            reviewTopic={reviewTopic}
            savingId={savingId}
            studyDraft={studyDraft}
            setStudyDraft={setStudyDraft}
            saveQuestionStudy={saveQuestionStudy}
            questionStudy={questionStudy}
            isStudyBusy={isStudyBusy}
            isStudySaving={isStudySaving}
            onRefreshStudy={() => onRefreshStudy(selectedTopic.id)}
            questionLog={questionLog}
            isLogBusy={isLogBusy}
            onRefreshLog={() => onRefreshLog(selectedTopic.id)}
            onPrintSingle={onPrintSingle}
            questionsPath={questionsPath}
          />
        )}
      </aside>

      {isTopicPage && routeFilePath && (
        <aside className="source-panel">
          <FileViewer filePath={routeFilePath} onClose={onCloseSourceFile} viewerContextTopicId={selectedTopic?.id} />
        </aside>
      )}

      <PrintTopicsModal
        isOpen={isPrintModalOpen}
        topics={topics}
        filteredTopics={visibleTopics}
        isPrinting={isPrinting}
        onClose={onClosePrintModal}
        onPrint={onPrintMultiple}
      />
    </div>
  );
}
