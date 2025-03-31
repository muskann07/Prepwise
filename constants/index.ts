import { Interview } from "../types/global";

export const dummyInteviews: Interview[] = [
  {
    id: "1",
    userId: "user1",
    role: "frontend developer",
    type: "Technical",
    techstack: ["React", "Typescript", "Nextjs"],
    level: "Junior",
    questions: ["What is react?"],
    finalized: false,
    createdAt: "2024-03-15T10:00:00z",
  },
  {
    id: "2",
    userId: "user2",
    role: "backend developer",
    type: "Behavioural",
    techstack: ["Nest", "Typescript", "Express"],
    level: "Mid-Level",
    questions: ["Explain about APIS"],
    finalized: false,
    createdAt: "2024-04-15T12:30:00z",
  },
];
