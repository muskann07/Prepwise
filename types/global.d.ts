declare global {
  type FormType = "sign-in" | "sign-up";

  type Interview = {
    id: string;
    userId: string;
    role: string;
    type: string;
    techstack: string[];
    level: string;
    questions: string[];
    finalized: boolean;
    createdAt: string;
  };

  interface Feedback {
    id: string;
    interviewId: string;
    totalScore: number;
    categoryScores: Array<{
      name: string;
      score: number;
      comment: string;
    }>;
    strengths: string[];
    areasForImprovement: string[];
    finalAssessment: string;
    createdAt: string;
  }

  interface InterviewCardProps {
    id?: string;
    userId?: string;
    role: string;
    type: string;
    techstack: string[];
    createdAt?: string;
  }

  interface TechIconProps {
    techStack: string[];
  }

  interface SigninParams {
    email: string;
    idToken: string;
  }

  interface SignupParams {
    uid: string;
    name: string;
    email: string;
    password?: string;
  }

  interface User {
    name: string | undefined;
    email: string | undefined;
    id: string | undefined;
  }

  interface AgentComponentProps {
    userName: string | undefined;
    userId?: string | undefined;
    interviewId?: string;
    type: "generate" | "interview";
    feedbackId?: string;
    questions?: string[];
  }

  interface SavedMesasge {
    role: "user" | "system" | "assistant";
    content: string;
  }

  interface GetLatestInterviewParams {
    userId: string;
    limit?: number;
  }

  interface GetFeedbackByInterviewIdParams {
    interviewId: string;
    userId: string;
  }

  interface CreateFeedbackParams {
    interviewId: string;
    userId: string;
    transcript: { role: string; content: string }[];
    feedbackId?: string;
  }

  interface RouteParams {
    params: Promise<Record<string, string>>;
    searchParams: Promise<Record<string, string>>;
  }

  interface InterviewFormParams {
    interviewId: string;
    role: string;
    level: string;
    type: string;
    techstack: string[];
    amount: number;
  }
}

export {};
