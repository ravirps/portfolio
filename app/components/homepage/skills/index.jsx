// @flow strict

import SkillsMarquee from "./skills-marquee";

function Skills() {
  return (
    <div id="skills" className="section-divider relative z-10 scroll-mt-20">
      <div className="pointer-events-none absolute left-[42%] top-6 h-[100px] w-[100px] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl dark:bg-primary/20" />

      <div className="-translate-y-px flex justify-center">
        <div className="w-3/4">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-primary to-transparent" />
        </div>
      </div>

      <div className="my-5 flex justify-center lg:py-8">
        <div className="section-heading-row justify-center pb-0">
          <span className="section-heading-line" />
          <span className="section-heading-pill">Skills</span>
          <span className="section-heading-line" />
        </div>
      </div>

      <div className="relative my-12 w-full">
        <SkillsMarquee />
      </div>
    </div>
  );
}

export default Skills;
