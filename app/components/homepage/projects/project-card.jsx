// @flow strict

import * as React from 'react';
import Link from 'next/link';
import { FaPlay, FaCheckCircle, FaStar } from 'react-icons/fa';

function ProjectCard({ project }) {

  return (
    <div className="group relative w-full overflow-hidden rounded-xl border-2 border-border/80 bg-gradient-to-br from-card to-muted/30 transition-all duration-300 hover:border-primary/40">
      {/* Header with gradient */}
      <div className="relative">
        <div className="h-2 w-full bg-gradient-to-r from-primary via-emerald-500 to-teal-600" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-emerald-500/10 to-teal-600/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      {/* Main Content */}
      <div className="p-6 lg:p-8">
        {/* Title & Role */}
        <div className="mb-6">
          <h3 className="mb-2 bg-gradient-to-r from-primary to-emerald-500 bg-clip-text text-2xl font-bold text-transparent lg:text-3xl">
            {project.name}
          </h3>
          <p className="text-sm font-medium text-muted-foreground">
            Role: <span className="text-primary">{project.role}</span>
          </p>
        </div>

        {/* Description */}
        <p className="mb-6 text-sm leading-relaxed text-muted-foreground lg:text-base">
          {project.description}
        </p>

        {/* Highlights */}
        {project.highlights && project.highlights.length > 0 && (
          <div className="mb-6">
            <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-primary">
              <FaStar className="text-amber-400" />
              Key Highlights
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {project.highlights.map((highlight, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-primary/20 bg-primary/5 px-3 py-2 text-center text-xs font-medium text-primary/90 transition-colors hover:bg-primary/10 lg:text-sm"
                >
                  {highlight}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Features */}
        {project.features && project.features.length > 0 && (
          <div className="mb-6">
            <h4 className="mb-3 text-sm font-semibold text-primary">Features</h4>
            <ul className="space-y-2">
              {project.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground lg:text-sm">
                  <FaCheckCircle className="mt-1 flex-shrink-0 text-emerald-500" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Tech Stack */}
        <div className="mb-6">
          <h4 className="mb-3 text-sm font-semibold text-primary">Tech Stack</h4>
          <div className="flex flex-wrap gap-2">
            {project.tools.map((tool, i) => (
              <span
                key={i}
                className="rounded-full border border-primary/25 bg-primary/5 px-3 py-1 text-xs font-medium text-primary transition-all duration-200 hover:border-primary/40 hover:bg-primary/10 lg:text-sm"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* Action Button */}
        {project.demo && (
          <div className="mt-8">
            <Link
              href={project.demo}
              target={project.demo.startsWith('http') ? '_blank' : '_self'}
              className="flex w-full transform items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-primary to-emerald-600 px-6 py-3 font-semibold text-primary-foreground transition-all duration-300 hover:scale-105 hover:from-emerald-600 hover:to-primary hover:shadow-lg hover:shadow-primary/25"
            >
              <FaPlay className="h-5 w-5" />
              <span className="text-base lg:text-lg">{project.launchText}</span>
            </Link>
          </div>
        )}
      </div>

      {/* Bottom Glow Effect */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-32 w-full bg-gradient-to-t from-primary/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </div>
  );
};

export default ProjectCard;
