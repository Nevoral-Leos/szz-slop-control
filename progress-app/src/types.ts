export type ExamRole = "primary" | "support";

export type AgentDefinition = {
  slug: string;
  name: string;
  contextDir: string;
  examRole: ExamRole;
  primaryCourses: string[];
  sourceCourses?: string[];
  supportCourses: string[];
  topicIds: number[];
  role: string;
};

export type TopicDefinition = {
  id: number;
  title: string;
  primaryAgent: string;
  primaryCourses: string[];
  supportCourses: string[];
};

export type TopicsConfig = {
  schemaVersion: number;
  examModel: {
    program: string;
    specialization: string;
    oralPreparationMinutes: number;
    answerStyle: string;
  };
  courseRoles: {
    primaryExamCourses: string[];
    supportOnlyCourses: string[];
    rule: string;
  };
  agents: AgentDefinition[];
  topics: TopicDefinition[];
};

export type ProgressTopic = {
  id: number;
  agent: string;
  status: string;
  confidence: number;
  repetitions: number;
  lastReviewed: string | null;
  nextReview: string | null;
};

export type ProgressState = {
  schemaVersion: number;
  description: string;
  lastUpdated: string | null;
  topics: ProgressTopic[];
};

export type MaterialStat = {
  agentSlug: string;
  contextDir: string;
  incomingPath: string;
  files: number;
  bytes: number;
};

export type QuestionLog = {
  topicId: number;
  path: string;
  content: string;
  updatedAt: string | null;
  bytes: number;
};

export type QuestionStudy = QuestionLog;

export type QuestionLogStat = {
  topicId: number;
  path: string;
  updatedAt: string | null;
  bytes: number;
};

export type AppPaths = {
  topics: string;
  progress: string;
  questions: string;
  materialIndex: string;
  sourceSummaries: string;
};

export type AppState = {
  topicsConfig: TopicsConfig;
  progress: ProgressState;
  materialStats: MaterialStat[];
  questionLogs: QuestionLogStat[];
  paths: AppPaths;
};

export type TopicRow = TopicDefinition & {
  agent: AgentDefinition | undefined;
  progress: ProgressTopic;
  material: MaterialStat | undefined;
};

export type ProgressPatch = Partial<Pick<ProgressTopic, "status" | "confidence" | "repetitions" | "lastReviewed" | "nextReview">>;
