import { NextRequest, NextResponse } from "next/server";
import { createFeedback } from "@/lib/actions/general.actions";

export async function POST(req: NextRequest) {
  try {
    const { interviewId, userId, transcript, feedbackId } = await req.json();

    const result = await createFeedback({
      interviewId,
      userId,
      transcript,
      feedbackId,
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
