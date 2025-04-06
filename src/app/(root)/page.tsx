import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import InterviewCard from "@/components/InterviewCard";
import { getCurrentUser } from "@/lib/actions/auth.action";
import {
  getInterviewByUserId,
  getLatestInterviews,
} from "@/lib/actions/general.actions";

async function HomePage() {
  const user = await getCurrentUser();
  if(!user) return;

  const [userInterviews, latestInterviews] = await Promise.all([
    await getInterviewByUserId(user?.id as string),
    await getLatestInterviews({ userId: user?.id as string }),
  ]);

  const hasPastInterviews = userInterviews?.length > 0;

  const hasUpcommingInterviews = latestInterviews?.length > 0;

  return (
    <>
      {/* top section */}
      <section className="card-cta text-white">
        <div className="flex flex-col gap-6 max-w-md">
          <h2>Prepare for an interview with AI</h2>
          <p className="text-lg">
            Practise at your will and get real-time feedback
          </p>
          <Button asChild className="btn-primary max-sm:w-full ">
            <Link href="/interview">
              Start an interview
            </Link>
          </Button>
        </div>
        <Image
          src="/robot.png"
          alt="robot-image"
          width={400}
          height={400}
          className="max-sm:hidden"
        />
      </section>

      {/* your interviews section */}
      <section className="flex flex-col gap-6 mt-8">
        <h2>Your Interviews</h2>
        <div className="interviews-section">
          {hasPastInterviews ? (
            userInterviews?.map((interview) => (            
              <InterviewCard {...interview} key={interview.id} />
            ))
          ) : (
            <p className="text-white text-2xl">You haven&apos;t taken any interviews yet.</p>
          )}
        </div>
      </section>

      {/* latest interviews section */}
      <section className="flex flex-col gap-6 mt-8">
        <h2>Latest Interviews</h2>
        <div className="interviews-section">
          {hasUpcommingInterviews ? (
            latestInterviews?.map((interview) => (
              <InterviewCard {...interview} key={interview.id} />
            ))
          ) : (
            <p className="text-white text-2xl"> There are no new interviews.</p>
          )}
        </div>
      </section>
    </>
  );
}

export default HomePage;