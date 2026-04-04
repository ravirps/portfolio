// @flow strict
import { educations } from "@/utils/data/educations";
import Image from "next/image";
import { Award, GraduationCap } from "lucide-react";

function Education() {
  const iitDegree = educations[0];

  return (
    <div id="education" className="section-divider relative z-50">
      <Image
        src="/section.svg"
        alt=""
        width={1572}
        height={795}
        className="absolute top-0 -z-10 opacity-80 dark:opacity-100"
      />
      <div className="-translate-y-px flex justify-center">
        <div className="w-3/4">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-primary to-transparent" />
        </div>
      </div>

      <div className="my-5 flex justify-center lg:py-8">
        <div className="section-heading-row justify-center pb-0">
          <span className="section-heading-line" />
          <span className="section-heading-pill">Education</span>
          <span className="section-heading-line" />
        </div>
      </div>

      <div className="mx-auto max-w-5xl pb-8">
        <article
          className="relative overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/[0.12] via-card to-card p-6 shadow-xl ring-1 ring-primary/15 sm:p-10"
          aria-labelledby="iit-education-heading"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-8 left-1/2 h-32 w-64 -translate-x-1/2 rounded-full bg-emerald-500/10 blur-2xl" />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
            <div className="min-w-0 flex-1 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full border border-primary/40 bg-primary/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-primary sm:text-xs">
                  Institute of National Importance
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-border bg-muted/80 px-2.5 py-1 text-[10px] font-medium text-muted-foreground sm:text-xs">
                  <Award className="h-3 w-3 text-primary" aria-hidden />
                  B.Tech
                </span>
              </div>

              <div className="flex flex-wrap items-end gap-2 sm:gap-3">
                <span
                  id="iit-education-heading"
                  className="bg-gradient-to-r from-primary via-emerald-400 to-teal-500 bg-clip-text text-4xl font-black tracking-tight text-transparent sm:text-6xl"
                >
                  IIT
                </span>
                <span className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
                  (BHU)
                </span>
              </div>
              <p className="text-sm font-medium text-muted-foreground sm:text-base">
                Indian Institute of Technology (BHU), Varanasi
              </p>

              <div className="flex flex-col gap-2 border-l-2 border-primary/50 pl-4 sm:pl-5">
                <p className="text-base font-semibold leading-snug text-foreground sm:text-lg">
                  {iitDegree.title}
                </p>
                <p className="text-sm text-muted-foreground">{iitDegree.duration}</p>
                {iitDegree.cgpa && (
                  <p className="inline-flex w-fit items-center rounded-md border border-primary/25 bg-primary/5 px-3 py-1 font-mono text-sm font-semibold text-primary">
                    {iitDegree.cgpa}
                  </p>
                )}
              </div>
            </div>

            <div className="flex shrink-0 flex-col items-center justify-center gap-3 self-center rounded-xl border border-border/80 bg-background/60 px-8 py-6 backdrop-blur-sm sm:px-10">
              <div className="rounded-full border border-primary/30 bg-primary/10 p-4 text-primary">
                <GraduationCap className="h-10 w-10 sm:h-12 sm:w-12" strokeWidth={1.5} />
              </div>
              <p className="max-w-[10rem] text-center text-xs font-medium leading-tight text-muted-foreground">
                Undergraduate engineering from one of India&apos;s premier IITs
              </p>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

export default Education;
