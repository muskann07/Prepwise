import React from "react";
import dayjs from "dayjs";
import Image from "next/image";
import { getRandomInterviewCover } from "../../public/utils";
import { Button } from "./ui/button";
import Link from "next/link";
import DisplayTechIcons from "./DisplayTechIcons";
import { getFeedbackByInterviewId } from "@/lib/actions/general.actions";
import { getCurrentUser } from "@/lib/actions/auth.action";
import DeleteInterviewBtn from "./DeleteInterviewBtn";

const InterviewCard = async function ({
  id,
  userId,
  type,
  techstack,
  role,
  createdAt,
}: InterviewCardProps) {
  const feedback =
    userId && id
      ? await getFeedbackByInterviewId({ interviewId: id, userId })
      : null;

  const normalizedType = /mix/gi.test(type) ? "Mixed" : type;

  const user = await getCurrentUser();

  const isUserInterview = user?.id === userId;

  const formattedDate = dayjs(
    feedback?.createdAt || createdAt || Date.now()
  ).format("MMM D, YYYY");

  

  return (
    <div className="card-border w-[360px] max-sm:w-full min-h-96 text-white">
      <div className="card-interview">
        <div>
          <div className="absolute top-0 right-0 w-fit px-4 py-2 rounded-bl-lg bg-light-600">
            <p className="badge-text">{normalizedType}</p>
          </div>
          <Image
            src={getRandomInterviewCover()}
            width={90}
            height={90}
            alt="cover-image"
            className="rounded-full object-fit size-[90px]"
          />
          <h3 className="mt-5 capitalize">{role} interview</h3>
          <div className="flex flex-row gap-5 mt-3">
            <div className="flex flex-row gap-2">
              <Image
                src="/calendar.svg"
                alt="calender"
                width={22}
                height={22}
              />
              <p>{formattedDate}</p>
            </div>
            <div className="flex flex-row gap-2 items-center">
              <Image src="/star.svg" width={22} height={22} alt="Star image" />
              <p>{feedback?.totalScore || "---"}/100</p>
            </div>
          </div>
          <p className="line-clamp-2 mt-5">
            {feedback?.finalAssessment ||
              "You haven't taken the interview yet. Take can book it now."}
          </p>
        </div>
        <div className="flex flex-row justify-between">
          <DisplayTechIcons techStack={techstack} />

          {isUserInterview && (
            <DeleteInterviewBtn id={id} />
          )}
          <Button
            className={` text-white ${
              isUserInterview && feedback ? "bg-green-500 hover:bg-green-600" : "bg-blue-500 hover:bg-blue-600"
            }`}
            asChild
          >
            <Link
              href={
                isUserInterview && feedback
                  ? `/interview//${id}/feedback`
                  : `/interview/${id}`
              }
            >
              {isUserInterview && feedback
                ? "Feedback"
                : "Interview"}
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default InterviewCard;
