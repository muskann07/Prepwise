import { Button } from "@/components/ui/button";
import { getCurrentUser } from "@/lib/actions/auth.action";
import {
  getFeedbackByInterviewId,
  getInterviewById,
} from "@/lib/actions/general.actions";
import Link from "next/link";
import { redirect } from "next/navigation";
import React from "react";
import DownloadFeedbackButton from "@/components/DownloadFeedback";

async function Page({ params }: RouteParams) {
  const { id } = await params;
  const user = await getCurrentUser();

  const interview = await getInterviewById(id);
  if (!interview) redirect("/");

  const feedback = await getFeedbackByInterviewId({
    interviewId: id,
    userId: user?.id as string,
  });

  console.log(feedback)

  
  return (
    <div className="max-w-4xl mx-auto px-6 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-4">
        <h2 className="text-2xl font-bold">Interview Feedback</h2>
        <p className="text-sm text-gray-500 mt-2 sm:mt-0">
          {new Date(feedback?.createdAt as string).toLocaleDateString()}
        </p>
      </div>

      {/* Strengths */}
      <div className="bg-blue-50 p-6 rounded-xl shadow-lg">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">
          ✅ Your Strengths
        </h3>
        <ul className="list-disc pl-5 space-y-2 ">
          {feedback?.strengths.map((str) => (
            <li className="text-gray-800" key={str}>
              {str}
            </li>
          ))}
        </ul>
      </div>

      {/* Areas for Improvement */}
      <div className="bg-yellow-50 p-6 rounded-xl shadow-lg">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">
          ⚠️ Areas for Improvement
        </h3>
        <ul className="list-disc pl-5 space-y-2 text-gray-700">
          {feedback?.areasForImprovement.map((area) => (
            <li className="text-gray-800" key={area}>
              {area}
            </li>
          ))}
        </ul>
      </div>

      {/* Category Scores */}
      <div className="bg-white p-6 rounded-xl shadow-lg space-y-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">
          📊 Category Scores
        </h3>
        {feedback?.categoryScores.map((category) => (
          <div key={category.name}>
            <div className="flex justify-between items-center font-medium text-gray-800">
              <span>{category.name}</span>
              <span className="text-green-600">{category.score}</span>
            </div>
            <p className="text-sm text-gray-600 mt-1">{category.comment}</p>
          </div>
        ))}
      </div>

      {/* Final Assessment */}
      <div className="bg-green-50 p-6 rounded-xl shadow-lg">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">
          📝 Final Assessment
        </h3>
        <p className="text-gray-700">{feedback?.finalAssessment}</p>
      </div>

      {/* Total Score */}
      <div className="bg-gray-100 p-6 rounded-xl shadow-lg flex items-center justify-between">
        <h3 className="text-xl font-semibold text-gray-800">🏁 Total Score</h3>
        <span className="text-2xl font-bold text-green-600">
          {feedback?.totalScore}
        </span>
      </div>

      {/* Footer Buttons */}
      <div className="flex flex-col sm:flex-row justify-center gap-6 pt-6">
        <Button className=" text-gray-800" asChild>
          <Link href={"/"}>Return Home</Link>
        </Button>
        <DownloadFeedbackButton interviewId={id} feedbackData={feedback} />
      </div>
    </div>
  );
}

export default Page;
