import React from "react";
import { getTechLogos } from "../../public/utils";
import Image from "next/image";
import { cn } from "@/lib/utils";

async function DisplayTechIcons({ techStack }: TechIconProps) {
  const techIcons = await getTechLogos(techStack);
  // console.log(techIcons);

  return (
    <div className="flex flex-row">
      {techIcons.slice(0, 3).map(({ tech, url }, index) => (
        <div
          key={index}
          className={cn("relative bg-slate-300 rounded-full p-2 flex-center", index >= 1 && '-ml-3')}
        >
          <span className="tech-tooltip">{tech}</span>
          <Image src={url} width={100} height={100} alt={tech} className="size-5"/>
        </div>
      ))}
    </div>
  );
}

export default DisplayTechIcons;
