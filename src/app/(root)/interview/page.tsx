import AgentComponent from "@/components/Agent";
import React from "react";

function InterviewPage() {
  return (
    <>
      <h3>Interview Generation</h3>
      <AgentComponent userName="You" userId="user1" type="generate" />
    </>
  );
}

export default InterviewPage;
