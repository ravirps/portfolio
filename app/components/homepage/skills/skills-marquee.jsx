"use client";

import Image from "next/image";
import Marquee from "react-fast-marquee";
import { skillsData } from "@/utils/data/skills";
import { skillsImage } from "@/utils/skill-image";

export default function SkillsMarquee() {
  return (
    <div className="w-full min-h-[12rem] overflow-x-hidden py-2">
      <Marquee
        gradient={false}
        speed={80}
        pauseOnHover
        pauseOnClick
        delay={0}
        play
        direction="left"
        className="flex w-full"
      >
        {skillsData.map((skill, id) => {
          const icon = skillsImage(skill);
          return (
            <div
              className="group relative m-3 flex h-fit min-w-fit w-36 flex-col items-center justify-center rounded-lg transition-all duration-500 sm:m-5"
              key={id}
            >
              <div className="h-full w-full rounded-lg border border-border bg-card shadow-sm transition-all duration-500 group-hover:border-primary/50">
                <div className="-translate-y-px flex justify-center">
                  <div className="w-3/4">
                    <div className="h-px w-full bg-gradient-to-r from-transparent via-primary to-transparent" />
                  </div>
                </div>
                <div className="flex flex-col items-center justify-center gap-3 p-6">
                  <div className="flex h-8 items-center justify-center sm:h-10">
                    {icon?.src ? (
                      <Image
                        src={icon.src}
                        alt={skill}
                        width={40}
                        height={40}
                        className="h-full w-auto rounded-lg"
                      />
                    ) : (
                      <span className="text-[10px] font-medium uppercase text-muted-foreground">
                        {skill.slice(0, 3)}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-foreground sm:text-lg">{skill}</p>
                </div>
              </div>
            </div>
          );
        })}
      </Marquee>
    </div>
  );
}
