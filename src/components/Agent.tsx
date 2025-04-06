"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { vapi } from "@/lib/vapi.sdk";
import { interviewer } from "../../constants";

enum CALLSTATUS {
  INACTIVE = "INACTIVE",
  CONNECTING = "CONNECTING",
  ACTIVE = "ACTIVE",
  FINISHED = "FINISHED",
}

const AgentComponent = ({
  userName,
  userId,
  type,
  interviewId,
  feedbackId,
  questions,
}: AgentComponentProps) => {
  const router = useRouter();

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [callStatus, setCallStatus] = useState<CALLSTATUS>(CALLSTATUS.INACTIVE);
  const [messages, setMessages] = useState<SavedMessage[]>([]);
  const [lastMessage, setLastMessage] = useState<string>("");

  useEffect(() => {
    const onCallStart = () => setCallStatus(CALLSTATUS.ACTIVE);

    const onCallEnd = () => setCallStatus(CALLSTATUS.FINISHED);

    const onMessage = (message: Message) => {
      if (message.type === "transcript" && message.transcriptType === "final") {
        const newMessage = { role: message.role, content: message.transcript };
        setMessages((prev) => [...prev, newMessage]);

        // ✅ Auto-end logic: If assistant says farewell
        if (
          message.role === "assistant" &&
          message.transcript.includes("#end-interview")
        ) {
          vapi.stop();
          setCallStatus(CALLSTATUS.FINISHED);
        }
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

  useEffect(() => {
    if (messages.length > 0) {
      setLastMessage(messages[messages.length - 1].content);
    }
    const handleGenerateFeedback = async (messages: SavedMessage[]) => {
      try {
        const res = await fetch("/api/generate-feedback", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            interviewId,
            userId,
            transcript: messages,
            feedbackId,
          }),
        });

        const data = await res.json();

        if (data.success && data.feedbackId) {
          router.push(`/interview/${interviewId}/feedback`);
        } else {
          console.log("Feedback generation failed");
          router.push("/");
        }
      } catch (err) {
        console.error("Client error generating feedback:", err);
        router.push("/");
      }
    };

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
    }
    {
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
          <button className="relative btn-call" onClick={handleCall}>
            <span
              className={cn(
                "absolute animate-ping rounded-full opacity-75",
                callStatus !== "CONNECTING" && "hidden"
              )}
            />
            <span className="relative">
              {callStatus === "INACTIVE" || callStatus === "FINISHED"
                ? "Call"
                : ". . ."}
            </span>
          </button>
        ) : (
          <button className="btn-disconnect" onClick={handleDisconnect}>
            Endcall
          </button>
        )}
      </div>
    </>
  );
};

export default AgentComponent;
