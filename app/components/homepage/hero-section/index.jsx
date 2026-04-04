// @flow strict

import { personalData } from "@/utils/data/personal-data";
import Image from "next/image";
import Link from "next/link";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { FaFacebook, FaTwitterSquare } from "react-icons/fa";
import { MdDownload } from "react-icons/md";
import { RiContactsFill } from "react-icons/ri";
import { SiLeetcode } from "react-icons/si";

function HeroSection() {
  return (
    <section className="relative flex flex-col items-center justify-between py-4 lg:py-12">
      <Image
        src="/hero.svg"
        alt="Hero"
        width={1572}
        height={795}
        className="absolute -top-[98px] -z-10"
      />

      <div className="grid grid-cols-1 items-start lg:grid-cols-2 lg:gap-12 gap-y-8">
        <div className="order-2 lg:order-1 flex flex-col items-start justify-center p-2 pb-20 md:pb-10 lg:pt-10">
          <h1 className="text-3xl font-bold leading-10 text-foreground md:font-extrabold lg:text-[2.6rem] lg:leading-[3.5rem]">
            Hello, <br />
            This is {' '}
            <span className="text-primary">{personalData.name}</span>
            {` , I'm a Professional `}
            <span className="text-primary">{personalData.designation}</span>
            .
          </h1>

          <div className="my-12 flex items-center gap-5">
            <Link
              href={personalData.github}
              target='_blank'
              className="text-primary transition-all duration-300 hover:scale-125"
            >
              <BsGithub size={30} />
            </Link>
            <Link
              href={personalData.linkedIn}
              target='_blank'
              className="text-primary transition-all duration-300 hover:scale-125"
            >
              <BsLinkedin size={30} />
            </Link>
            <Link
              href={personalData.facebook}
              target='_blank'
              className="text-primary transition-all duration-300 hover:scale-125"
            >
              <FaFacebook size={30} />
            </Link>
            <Link
              href={personalData.leetcode}
              target='_blank'
              className="text-primary transition-all duration-300 hover:scale-125"
            >
              <SiLeetcode size={30} />
            </Link>
            <Link
              href={personalData.twitter}
              target='_blank'
              className="text-primary transition-all duration-300 hover:scale-125"
            >
              <FaTwitterSquare size={30} />
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link href="#contact" className="rounded-full bg-gradient-to-r from-primary to-emerald-600 p-px transition-all duration-300 hover:from-emerald-600 hover:to-primary">
              <button type="button" className="flex items-center gap-1 rounded-full border-none bg-card px-3 py-3 text-center text-xs font-medium uppercase tracking-wider text-card-foreground no-underline transition-all duration-200 ease-out hover:gap-3 md:px-8 md:py-4 md:text-sm md:font-semibold">
                <span>Contact me</span>
                <RiContactsFill size={16} />
              </button>
            </Link>

            <a
              className="flex items-center gap-1 rounded-full bg-gradient-to-r from-primary to-emerald-600 px-3 py-3 text-center text-xs font-medium uppercase tracking-wider text-primary-foreground no-underline transition-all duration-200 ease-out hover:gap-3 hover:no-underline md:px-8 md:py-4 md:text-sm md:font-semibold"
              role="button"
              href={personalData.resume}
              download={personalData.resumeFilename}
            >
              <span>Get Resume</span>
              <MdDownload size={16} />
            </a>
          </div>

        </div>
        <div className="relative order-1 rounded-lg border border-border bg-gradient-to-br from-card to-muted/40 lg:order-2">
          <div className="flex flex-row">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-primary to-emerald-500" />
            <div className="h-px w-full bg-gradient-to-r from-emerald-500 to-transparent" />
          </div>
          <div className="px-4 lg:px-8 py-5">
            <div className="flex flex-row space-x-2">
              <div className="h-3 w-3 rounded-full bg-red-400"></div>
              <div className="h-3 w-3 rounded-full bg-orange-400"></div>
              <div className="h-3 w-3 rounded-full bg-green-200"></div>
            </div>
          </div>
          <div className="overflow-hidden border-t-2 border-border px-4 py-4 lg:px-8 lg:py-8">
            <code className="font-mono text-xs md:text-sm lg:text-base">
              <div className="blink">
                <span className="mr-2 text-primary">const</span>
                <span className="mr-2 text-foreground">coder</span>
                <span className="mr-2 text-primary">=</span>
                <span className="text-muted-foreground">{'{'}</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-foreground">name:</span>
                <span className="text-muted-foreground">{`'`}</span>
                <span className="text-amber-500 dark:text-amber-300">Ravi Pratap Singh</span>
                <span className="text-muted-foreground">{`',`}</span>
              </div>
              <div className="ml-4 lg:ml-8 mr-2">
                <span className="text-foreground">skills:</span>
                <span className="text-muted-foreground">{`['`}</span>
                <span className="text-amber-500 dark:text-amber-300">React</span>
                <span className="text-muted-foreground">{"', '"}</span>
                <span className="text-amber-500 dark:text-amber-300">NextJS</span>
                <span className="text-muted-foreground">{"', '"}</span>
                <span className="text-amber-500 dark:text-amber-300">Redux</span>
                <span className="text-muted-foreground">{"', '"}</span>
                <span className="text-amber-500 dark:text-amber-300">Express</span>
                <span className="text-muted-foreground">{"', '"}</span>
                <span className="text-amber-500 dark:text-amber-300">NestJS</span>
                <span className="text-muted-foreground">{"', '"}</span>
                <span className="text-amber-500 dark:text-amber-300">MySql</span>
                <span className="text-muted-foreground">{"', '"}</span>
                <span className="text-amber-500 dark:text-amber-300">MongoDB</span>
                <span className="text-muted-foreground">{"', '"}</span>
                <span className="text-amber-500 dark:text-amber-300">Docker</span>
                <span className="text-muted-foreground">{"', '"}</span>
                <span className="text-amber-500 dark:text-amber-300">AWS</span>
                <span className="text-muted-foreground">{"'],"}</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-foreground">hardWorker:</span>
                <span className="text-orange-500">true</span>
                <span className="text-muted-foreground">,</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-foreground">quickLearner:</span>
                <span className="text-orange-500">true</span>
                <span className="text-muted-foreground">,</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-foreground">problemSolver:</span>
                <span className="text-orange-500">true</span>
                <span className="text-muted-foreground">,</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-emerald-500">hireable:</span>
                <span className="text-orange-500">function</span>
                <span className="text-muted-foreground">{'() {'}</span>
              </div>
              <div>
                <span className="ml-8 lg:ml-16 mr-2 text-orange-500">return</span>
                <span className="text-muted-foreground">{`(`}</span>
              </div>
              <div>
                <span className="ml-12 lg:ml-24 text-sky-500">this.</span>
                <span className="mr-2 text-foreground">hardWorker</span>
                <span className="text-amber-500">&amp;&amp;</span>
              </div>
              <div>
                <span className="ml-12 lg:ml-24 text-sky-500">this.</span>
                <span className="mr-2 text-foreground">problemSolver</span>
                <span className="text-amber-500">&amp;&amp;</span>
              </div>
              <div>
                <span className="ml-12 lg:ml-24 text-sky-500">this.</span>
                <span className="mr-2 text-foreground">skills.length</span>
                <span className="mr-2 text-amber-500">&gt;=</span>
                <span className="text-orange-500">5</span>
              </div>
              <div><span className="ml-8 lg:ml-16 mr-2 text-muted-foreground">{`);`}</span></div>
              <div><span className="ml-4 lg:ml-8 text-muted-foreground">{`};`}</span></div>
              <div><span className="text-muted-foreground">{`};`}</span></div>
            </code>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;