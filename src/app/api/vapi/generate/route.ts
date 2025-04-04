import { NextRequest, NextResponse } from "next/server";
import { generateText } from "ai";
import { google } from "@ai-sdk/google";
import { getRandomInterviewCover } from "../../../../../public/utils";
import { db } from "../../../../../firebase/admin";

export async function GET() {
  return NextResponse.json({ success: true, data: "Thanks" }, { status: 200 });
}

export async function POST(req: NextRequest) {
  const { type, role, level, techstack, userid, amount } = await req.json();

  try {
    const { text: questions } = await generateText({
      model: google("gemini-2.0-flash-001"),
      prompt: `Prepare questions for a job interview.
        The job role is ${role}.
        The job experience level is ${level}.
        The tech stack used in the job is ${techstack}.
        The focus between behavioural and technical question should lean towards ${type}
        The amount of questions required is ${amount}
        Please return only the questions without any additional text.
        The questions are going to be used by voice assistant so donot use "/" or "*" or any special characters that might break the system,
        Return the question formatted like this,
        ["Question 1", "Question 2", "Question 3"]

        Thank you<3
        `,
    });

    const interview = {
      role,
      type,
      level,
      techstack: techstack.split(","),
      questions: JSON.parse(questions),
      userId: userid,
      finalized: true,
      coverImage: getRandomInterviewCover(),
      createdAt: new Date().toISOString(),
    };

    await db.collection("interviews").add(interview);

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, message: "Error in generating interview " },
      { status: 500 }
    );
  }
}
