// @flow strict

import { experiences } from "@/utils/data/experience";
import Image from "next/image";
import { BsPersonWorkspace } from "react-icons/bs";
import experience from '../../../assets/lottie/code.json';
import AnimationLottie from "../../helper/animation-lottie";
import GlowCard from "../../helper/glow-card";

function Experience() {
  return (
    <div id="experience" className="section-divider relative z-50">
      <Image
        src="/section.svg"
        alt="Hero"
        width={1572}
        height={795}
        className="absolute top-0 -z-10 opacity-80 dark:opacity-100"
      />

      <div className="my-5 flex justify-center lg:py-8">
        <div className="section-heading-row justify-center pb-0">
          <span className="section-heading-line" />
          <span className="section-heading-pill">Experiences</span>
          <span className="section-heading-line" />
        </div>
      </div>

      <div className="py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          <div className="flex justify-center items-start">
            <div className="w-full h-full">
              <AnimationLottie animationPath={experience} />
            </div>
          </div>

          <div>
            <div className="flex flex-col gap-6">
              {
                experiences.map(experience => (
                  <GlowCard key={experience.id} identifier={`experience-${experience.id}`}>
                    <div className="p-3 relative">
                      <Image
                        src="/blur-23.svg"
                        alt="Hero"
                        width={1080}
                        height={200}
                        className="absolute bottom-0 opacity-80"
                      />
                      <div className="flex justify-center">
                        <p className="text-xs text-primary sm:text-sm">
                          {experience.duration}
                        </p>
                      </div>
                      <div className="flex items-start gap-x-8 px-3 py-5">
                        <div className="text-primary transition-all duration-300 hover:scale-125">
                          <BsPersonWorkspace size={36} />
                        </div>
                        <div className="flex-1">
                          <p className="mb-2 text-base font-medium uppercase text-foreground sm:text-xl">
                            {experience.title}
                          </p>
                          <p className="mb-2 text-sm font-semibold text-primary sm:text-base">
                            {experience.company}
                          </p>
                          {experience.location && (
                            <p className="mb-3 text-xs text-muted-foreground sm:text-sm">
                              📍 {experience.location}
                            </p>
                          )}
                          {experience.description && (
                            <p className="mb-4 text-sm italic text-muted-foreground">
                              {experience.description}
                            </p>
                          )}
                          {experience.responsibilities && experience.responsibilities.length > 0 && (
                            <div className="mt-4">
                              <p className="mb-2 text-sm font-semibold text-primary">Key Achievements:</p>
                              <ul className="list-inside list-disc space-y-2 text-xs text-muted-foreground sm:text-sm">
                                {experience.responsibilities.slice(0, 5).map((resp, idx) => (
                                  <li key={idx} className="leading-relaxed">{resp}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                          {experience.technologies && experience.technologies.length > 0 && (
                            <div className="mt-4">
                              <p className="mb-2 text-sm font-semibold text-primary">Technologies:</p>
                              <div className="flex flex-wrap gap-2">
                                {experience.technologies.map((tech, idx) => (
                                  <span key={idx} className="rounded-md border border-primary/25 bg-primary/10 px-2 py-1 text-xs text-primary">
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </GlowCard>
                ))
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;