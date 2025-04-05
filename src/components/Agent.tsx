"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { vapi } from "@/lib/vapi.sdk";
import { interviewer } from "../../constants";
import { createFeedback } from "@/lib/actions/general.actions";

enum CALLSTATUS {
  INACTIVE = "INACTIVE",
  CONNECTING = "CONNECTING",
  ACTIVE = "ACTIVE",
  FINISHED = "FINISHED",
}

function AgentComponent({
  userName,
  userId,
  type,
  interviewId,
  questions,
}: AgentComponentProps) {
  const router = useRouter();

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [callStatus, setCallStatus] = useState<CALLSTATUS>(CALLSTATUS.INACTIVE);
  const [messages, setMessages] = useState<SavedMesasge[]>([]);

  useEffect(() => {
    const onCallStart = () => setCallStatus(CALLSTATUS.ACTIVE);

    const onCallEnd = () => setCallStatus(CALLSTATUS.FINISHED);

    const onMessage = (message: Message) => {
      if (message.type === "transcript" && message.transcriptType === "final") {
        const newMessage = { role: message.role, content: message.transcript };
        setMessages((prev) => [...prev, newMessage]);
      }
    };

    const onSpeechStart = () => setIsSpeaking(true);

    const onSpeechEnd = () => setIsSpeaking(false);

    const onError = (error: Error) => console.log("Error", error);

    vapi.on("call-start", onCallStart);
    vapi.on("call-end", onCallEnd);
    vapi.on("message", onMessage);
    vapi.on("speech-start", onSpeechStart);
    vapi.on("speech-end", onSpeechEnd);
    vapi.on("error", onError);

    return () => {
      vapi.off("call-start", onCallStart);
      vapi.off("call-end", onCallEnd);
      vapi.off("message", onMessage);
      vapi.off("speech-start", onSpeechStart);
      vapi.off("speech-end", onSpeechEnd);
      vapi.off("error", onError);
    };
  }, []);

  const handleGenerateFeedback = async function (messages: SavedMesasge[]) {
    console.log("generate feedback here");

    const { success, feedbackId: id } = await createFeedback({
      interviewId,
      userId,
      transcript: messages,
    });

    if (success && id) {
      router.push(`/interview/${interviewId}/feedback`);
    } else {
      console.log("Error in saving feedback");
      router.push("/");
    }
  };

  useEffect(() => {
    if (callStatus === CALLSTATUS.FINISHED) {
      if (type === "generate") {
        router.push("/");
      } else {
        handleGenerateFeedback(messages);
      }
    }
  }, [messages, callStatus, TypeError, userId]);

  const handleCall = async () => {
    setCallStatus(CALLSTATUS.ACTIVE);

    // when using use client, use NEXT_PUBLIC..... for the env variables you want to access
    // console.log('Environment variable',process.env.NEXT_PUBLIC_VAPI_WORKFLOW_ID)

    if (type === "generate") {
      //created from vapi dashboard
      await vapi.start(process.env.NEXT_PUBLIC_VAPI_WORKFLOW_ID, {
        variableValues: {
          username: userName,
          userid: userId,
        },
      });
    } else if (type === "interview") {
      let formattedQuestions = "";

      if (questions) {
        formattedQuestions = questions.map((ques) => `-${ques}`).join("\n");
      }
      //created from code
      await vapi.start(interviewer, {
        variableValues: {
          questions: formattedQuestions,
        },
      });
    }
  };

  const handleDisconnect = async () => {
    setCallStatus(CALLSTATUS.FINISHED);
    vapi.stop();
  };

  const latestMessage = messages[messages.length - 1]?.content;

  const isCallInactiveOrFinished =
    callStatus === CALLSTATUS.INACTIVE || CALLSTATUS.FINISHED;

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
              src="/user-avatar.jpg"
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
              key={latestMessage}
            >
              {latestMessage}
            </p>
          </div>
        </div>
      ) : (
        ""
      )}

      {/* buttons to determine what to do with the call */}
      <div className="w-full flex justify-center">
        {callStatus !== "ACTIVE" ? (
          <button className="relative btn-call" onClick={handleCall}>
            <span
              className={cn(
                "absolute animate-ping rounded-full opacity-75",
                callStatus !== "CONNECTING" && "hidden"
              )}
            />
            <span>{isCallInactiveOrFinished ? "CALL" : "...."}</span>
          </button>
        ) : (
          <button className="btn-disconnect" onClick={handleDisconnect}>
            Endcall
          </button>
        )}
      </div>
    </>
  );
}

export default AgentComponent;
