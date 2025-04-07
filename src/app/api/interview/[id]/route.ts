import { deleteInterviewRecord } from "@/lib/actions/general.actions";
import { NextResponse } from "next/server";

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  const { id } = await params;
  console.log("interview id", id)
  try {
    const result = await deleteInterviewRecord(id);
    if (!result) throw new Error("Error in deleting interview");
    return NextResponse.json({ success: true, message: "Interview Deleted successfully" });
  } catch (error) {
    console.log("Error in deleting interview", error);
    return NextResponse.json({ success: false, message: "Error in deleting interview" }, { status: 500 });
  }
}
