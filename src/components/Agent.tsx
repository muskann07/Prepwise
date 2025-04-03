import { cn } from "@/lib/utils";
import Image from "next/image";
import React from "react";

enum CALLSTATUS {
  INACTIVE = "INACTIVE",
  CONNECTING = "CONNECTING",
  ACTIVE = "ACTIVE",
  FINISHED = "FINISHED",
}

function AgentComponent({ userName, userId, type }: AgentComponentProps) {
  const callStatus = CALLSTATUS.FINISHED;
  const isSpeaking = true;

  const messages = [
    "What is your job title?",
    "My name is agent, nice to meet u",
  ];
  const lastMessage = messages[messages.length - 1];

  return (
    <>
      {/* interface showing the ai and the user */}
      <div className="call-view">
        <div className="card-interviewer">
          <div className="avatar">
            <Image
              src="/ai-avatar.png"
              alt="vapi"
              width={65}
              height={54}
              className="object-cover"
            />
            {isSpeaking && <span className="animate-speak"></span>}
          </div>
          <h3>AI Interviewer</h3>
        </div>

        <div className="card-border">
          <div className="card-content">
            <Image
              src="/user-avatar.png"
              alt="User avatar"
              width={540}
              height={540}
              className="rounded-full object-cover size-[120px]"
            />
            <h3>{userName}</h3>
          </div>
        </div>
      </div>

      {messages.length > 0 ? (
        <div className="transcript-border">
          <div className="transcript">
            <p
              className={cn(
                "transition-opacity duration-500 opacity-0",
                "animate-fadeIn, opacity-100"
              )}
              key={lastMessage}
            >
              {lastMessage}
            </p>
          </div>
        </div>
      ) : (
        ""
      )}

      {/* buttons to determine what to do with the call */}
      <div className="w-full flex justify-center">
        {callStatus !== "ACTIVE" ? (
          <button className="relative btn-call">
            <span
              className={cn(
                "absolute animate-ping rounded-full opacity-75",
                (callStatus !== "CONNECTING") & "hidden"
              )}
            />
            <span>
              {callStatus === "INACTIVE" || callStatus === "FINISHED"
                ? "CALL"
                : "...."}
            </span>
          </button>
        ) : (
          <button className="btn-disconnect">Endcall</button>
        )}
      </div>
    </>
  );
}

export default AgentComponent;
