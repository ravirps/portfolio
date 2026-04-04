"use client";

import { FiDownload } from "react-icons/fi";
import { useRef } from "react";
import "./resume.css";

export default function Resume() {
  const resumeRef = useRef(null);

  const handleDownload = async () => {
    const element = resumeRef.current;
    if (!element) return;

    const html2pdf = (await import('html2pdf.js')).default;
    
    const opt = {
      margin: [0.5, 0.6],
      filename: 'Ravi_Pratap_Singh_Resume.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(element).save();
  };

  return (
    <div className="py-8">
      {/* Download Button - Fixed at top, hidden in print */}
      <div className="flex justify-center mb-8 print:hidden">
        <button 
          onClick={handleDownload}
          className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-emerald-600 px-8 py-3 font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-105 hover:shadow-lg hover:shadow-primary/25"
        >
          <FiDownload />
          Download/Print Resume
        </button>
      </div>

      {/* Resume Document - LaTeX Style */}
      <div ref={resumeRef} className="resume-document max-w-[8.5in] mx-auto bg-white text-black p-12 shadow-2xl print:shadow-none print:p-0">
        {/* Header */}
        <div className="text-center mb-6 pb-4 border-b-2 border-black">
          <h1 className="text-4xl font-bold mb-2 uppercase tracking-wide">
            Ravi Pratap Singh
          </h1>
          <p className="text-base font-bold mb-3">
            Software Engineer (SDE 2) | React/TypeScript Specialist
          </p>
          <div className="text-sm space-y-1">
            <div>
              <span className="font-bold">Phone:</span> +91 8601065279 | <span className="font-bold">Email:</span> raviand26748@gmail.com
            </div>
            <div>
              <span className="font-bold">LinkedIn:</span> linkedin.com/in/ravi-singh-iitbhu | <span className="font-bold">Portfolio:</span> portfolio-p6os.vercel.app
            </div>
          </div>
        </div>

        {/* Summary */}
        <section className="mb-6">
          <h2 className="text-xl font-bold mb-3 uppercase tracking-wide border-b border-black pb-1">
            Summary
          </h2>
          <p className="text-sm leading-relaxed">
            Software Engineer with <span className="font-bold">4.5+ years at AiDash</span> building enterprise SaaS platforms. 
            Specialized in React development, and geospatial visualization. Architected <span className="font-bold">Server-Driven UI framework</span> and 
            delivered solutions serving <span className="font-bold">100+ B2B clients</span>. <span className="font-bold">IIT (BHU) Varanasi</span> graduate 
            with strong foundation in algorithms and scalable system design.
          </p>
        </section>

        {/* Technical Skills */}
        <section className="mb-6">
          <h2 className="text-xl font-bold mb-3 uppercase tracking-wide border-b border-black pb-1">
            Technical Skills
          </h2>
          <div className="text-sm space-y-2">
            <div>
              <span className="font-bold">Languages:</span> JavaScript (ES6+), TypeScript, C++, HTML5, CSS3, SQL, Python
            </div>
            <div>
              <span className="font-bold">Frontend:</span> React.js, Redux, React Query, Material-UI, Mapbox, AG-Grid, Next.js
            </div>
            <div>
              <span className="font-bold">Tools and Testing:</span> Git, Jenkins, Cypress, Jest, React Testing Library, ESLint, Webpack
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="mb-6">
          <h2 className="text-xl font-bold mb-3 uppercase tracking-wide border-b border-black pb-1">
            Education
          </h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-start mb-1">
                <h3 className="text-base font-bold">Indian Institute of Technology (BHU) Varanasi</h3>
                <span className="text-sm font-bold">July 2017 – June 2021</span>
              </div>
              <div className="flex justify-between items-start text-sm">
                <p className="italic">Bachelor of Technology in Chemical Engineering; CGPA: 8.13/10</p>
                <p className="italic">Varanasi, Uttar Pradesh</p>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-start mb-1">
                <h3 className="text-base font-bold">SDDT Inter College</h3>
                <span className="text-sm font-bold">June 2014 – March 2016</span>
              </div>
              <div className="flex justify-between items-start text-sm">
                <p className="italic">Central Board of Secondary Education; Grade: 83 percent</p>
                <p className="italic">Gorakhpur, Uttar Pradesh</p>
              </div>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="mb-6">
          <h2 className="text-xl font-bold mb-3 uppercase tracking-wide border-b border-black pb-1">
            Experience
          </h2>
          <div>
            <div className="flex justify-between items-start mb-1">
              <h3 className="text-base font-bold">Software Engineer (SDE 2)</h3>
              <span className="text-sm font-bold">April 2021 – Present</span>
            </div>
            <div className="flex justify-between items-start mb-2">
              <p className="text-sm italic">AiDash</p>
              <p className="text-sm italic">Bangalore, India</p>
            </div>
            <p className="text-xs italic mb-4">
              Developing IVMS - AiDash&apos;s flagship enterprise vegetation management platform serving 100+ B2B clients
            </p>

            {/* Impact and Scale */}
            <div className="mb-4">
              <h4 className="text-base font-bold mb-2">Impact and Scale:</h4>
              <ul className="list-disc ml-5 space-y-1 text-sm">
                <li>Built multitenant enterprise platform serving <span className="font-bold">100+ utility company clients</span> with configurable workflows and reusable component library</li>
                <li>Implemented hybrid state management using <span className="font-bold">Redux-Saga, Easy-Peasy, and React Query</span> across <span className="font-bold">10+ feature modules</span></li>
                <li>Independently led React upgrade and codebase modernization, resolving 387 TypeScript issues and delivering a stable, production-ready build.</li>
              </ul>
            </div>

            {/* Key Technical Achievements */}
            <div className="mb-4">
              <h4 className="text-base font-bold mb-2">Key Technical Achievements:</h4>
              <ul className="list-disc ml-5 space-y-1 text-sm">
                <li>Enhanced <span className="font-bold">AiDash Map</span>, a custom map component using Mapbox and React, supporting highly configurable multilayered maps for complex data visualization</li>
              </ul>
            </div>

            {/* System Architecture and Design */}
            <div className="mb-4">
              <h4 className="text-sm font-bold mb-2">System Architecture and Design</h4>
              <ul className="list-disc ml-5 space-y-1 text-sm">
                <li>Led the end-to-end development of a <span className="font-bold">Server-Driven UI (SDUI) framework</span> with intelligent components, reducing development effort and enhancing code maintainability</li>
                <li>Built <span className="font-bold">tier level configurability framework</span> enabling dynamic feature adjustment based on client tiers with flexible page design system</li>
              </ul>
            </div>

            {/* Enterprise Features */}
            <div className="mb-4">
              <h4 className="text-sm font-bold mb-2">Enterprise Features</h4>
              <ul className="list-disc ml-5 space-y-1 text-sm">
                <li>Implemented <span className="font-bold">AG-Grid Enterprise</span> with server side row model, advanced filtering, and state persistence for large dataset handling</li>
              </ul>
            </div>

            {/* Testing and Quality Assurance */}
            <div>
              <h4 className="text-sm font-bold mb-2">Testing and Quality Assurance</h4>
              <ul className="list-disc ml-5 space-y-1 text-sm">
                <li>Led improvements to the testing and quality ecosystem by integrating <span className="font-bold">Cypress E2E testing</span>, increasing UI coverage, and reducing regressions. Enhanced overall code quality by enabling TypeScript strict mode, tightening <span className="font-bold">ESLint rules</span>, improving <span className="font-bold">Jest/React Testing Library</span> setups, and expanding <span className="font-bold">CI/CD automation</span></li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
