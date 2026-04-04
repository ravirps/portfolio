// @flow strict

import { personalData } from "@/utils/data/personal-data";
import Image from "next/image";


function AboutSection() {
  return (
    <div id="about" className="relative my-12 lg:my-16">
      <div className="absolute top-16 -right-8 hidden flex-col items-center lg:flex">
        <span className="section-heading-pill-vertical w-fit">ABOUT ME</span>
        <span className="section-heading-stem" />
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16">
        <div className="order-2 lg:order-1">
          <p className="mb-5 text-xl font-medium uppercase text-primary">
            Who I am?
          </p>
          <p className="text-sm leading-relaxed text-foreground/90 lg:text-lg">
            {personalData.description}
          </p>
        </div>
        <div className="flex justify-center order-1 lg:order-2">
          <Image
            src={personalData.profile}
            width={280}
            height={280}
            alt="Ravi Pratap Singh"
            className="rounded-lg transition-all duration-1000 grayscale hover:grayscale-0 hover:scale-110 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};

export default AboutSection;