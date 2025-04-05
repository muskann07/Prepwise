import { getInterviewById } from "@/lib/actions/general.actions";
import Image from "next/image";
import { redirect } from "next/navigation";
import { getRandomInterviewCover } from "../../../../../public/utils";
import DisplayTechIcons from "@/components/DisplayTechIcons";
import AgentComponent from "@/components/Agent";
import { getCurrentUser } from "@/lib/actions/auth.action";

export default async function Page({ params }: RouteParams) {
  const { id } = await params;
  const interview = await getInterviewById(id);
  const user = await getCurrentUser();

  if (!interview) redirect("/");

  return (
    <>
      <div className="flex flex-row gap-4 justify-between">
        <div className="flex flex-row gap-4 items-center max-sm:flex-col">
          <div className="flex flex-row gap-4 items-center">
            <Image
              src={getRandomInterviewCover()}
              width={40}
              height={40}
              alt="interviewImage"
              className="rounded-full object-cover size-[40px]"
            />
            <h3 className="capitalize">{interview.role}</h3>
          </div>
          <DisplayTechIcons techStack={interview.techstack} />
        </div>
        <p className="bg-dark-200 px-4 py-2 rounded-lg h-fit capitalize">
          {interview.type}
        </p>
      </div>
      <AgentComponent
        userName={user?.name || ""}
        userId={user?.id}
        interviewId={id}
        type="interview"
        questions={interview.questions}
      />
    </>
  );
}
