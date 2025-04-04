import AgentComponent from "@/components/Agent";
import { getCurrentUser } from "@/lib/actions/auth.action";
import React from "react";

async function InterviewPage() {
  const user = await getCurrentUser();

  return (
    <>
      <h3>Interview Generation</h3>
      <AgentComponent userName={user?.name} userId={user?.id} type="generate" />
    </>
  );
}

export default InterviewPage;
