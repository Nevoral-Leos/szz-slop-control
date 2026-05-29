import { ConfidenceControl } from "./ConfidenceControl";
import { StudyMaterialPanel } from "./StudyMaterialPanel";
import { TopicHeading } from "./TopicHeading";
import { TopicMarkdownPanel } from "./TopicMarkdownPanel";
import { TopicProgressControls } from "./TopicProgressControls";
import "../../styles/topic-detail.css";
import type { ProgressPatch, QuestionLog, QuestionStudy, TopicRow } from "../../types";

interface TopicDetailProps {
  selectedTopic: TopicRow;
  isTopicPage: boolean;
  closeTopicPage: () => void;
  patchTopic: (id: number, patch: ProgressPatch) => Promise<void>;
  reviewTopic: () => Promise<void>;
  savingId: number | null;
  studyDraft: string;
  setStudyDraft: (v: string) => void;
  saveQuestionStudy: () => Promise<void>;
  questionStudy: QuestionStudy | null;
  isStudyBusy: boolean;
  isStudySaving: boolean;
  onRefreshStudy: () => void;
  questionLog: QuestionLog | null;
  isLogBusy: boolean;
  onRefreshLog: () => void;
  onPrintSingle: (includeAgentEntries: boolean) => void;
  questionsPath: string;
}

export function TopicDetail({
  selectedTopic,
  isTopicPage,
  closeTopicPage,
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
  questionsPath,
}: TopicDetailProps) {
  return (
    <>
      <TopicHeading topic={selectedTopic} isTopicPage={isTopicPage} onCloseTopicPage={closeTopicPage} />
      <ConfidenceControl topic={selectedTopic} onPatchTopic={patchTopic} />
      <TopicProgressControls topic={selectedTopic} savingId={savingId} onPatchTopic={patchTopic} onReviewTopic={reviewTopic} />

      <StudyMaterialPanel
        path={questionStudy?.path ?? questionsPath}
        content={questionStudy?.content}
        draft={studyDraft}
        setDraft={setStudyDraft}
        isBusy={isStudyBusy}
        isSaving={isStudySaving}
        onRefresh={onRefreshStudy}
        onSave={saveQuestionStudy}
        onPrint={onPrintSingle}
        topicId={selectedTopic.id}
      />

      <TopicMarkdownPanel
        className="question-log-box"
        title="Agent log"
        path={questionLog?.path ?? questionsPath}
        helperText="Copilot/SZZ agenti zapisují odpovědi a poznámky ze studia přímo do souboru otázky. Appka tady log jen čte."
        refreshLabel="Obnovit agent log"
        isBusy={isLogBusy}
        onRefresh={onRefreshLog}
        content={questionLog?.content}
        emptyText="Zatím bez logu. Použij Copilot přímo s příslušným SZZ agentem; po odpovědi agent zapíše záznam do tohoto topic folderu."
        loadingText="Načítám agent log."
        topicId={selectedTopic.id}
      />
    </>
  );
}
