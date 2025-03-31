import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { dummyInteviews } from "../../../constants";
import InterviewCard from "@/components/InterviewCard";

function HomePage() {
  return (
    <>
      {/* top section */}
      <section className="card-cta">
        <div className="flex flex-col gap-6 max-w-md">
          <h2>Prepare for an interview with AI</h2>
          <p className="text-lg">
            Practise at your will and get real-time feedback
          </p>
          <Button asChild className="btn-primary max-sm:w-full">
            <Link href="/interview" className="">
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
          {dummyInteviews.map((interview) => (
            <InterviewCard interview={interview} key={interview.id} />
          ))}
        </div>
      </section>

      {/* take an interview */}
      <section className="flex flex-col gap-6 mt-8">
        <h2>Take an Interview</h2>
        <div className="interviews-section">

          {dummyInteviews.map((interview) => (
            <InterviewCard interview={interview} key={interview.id}/>
          ))}

          {/* <p>There are no interviews available</p> */}
        </div>
      </section>
    </>
  );
}

export default HomePage;
