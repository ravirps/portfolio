// @flow strict

import * as React from 'react';
import Link from 'next/link';
import { FaPlay, FaCheckCircle, FaStar } from 'react-icons/fa';

function ProjectCard({ project }) {

  return (
    <div className="from-[#0d1224] border-[#1b2c68a0] relative rounded-xl border-2 bg-gradient-to-br to-[#0a0d37] w-full overflow-hidden group hover:border-violet-500/50 transition-all duration-300">
      {/* Header with gradient */}
      <div className="relative">
        <div className="h-2 w-full bg-gradient-to-r from-pink-500 via-violet-500 to-purple-500"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-pink-500/20 via-violet-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      {/* Main Content */}
      <div className="p-6 lg:p-8">
        {/* Title & Role */}
        <div className="mb-6">
          <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2 bg-clip-text text-transparent bg-gradient-to-r from-[#16f2b3] to-violet-400">
            {project.name}
          </h3>
          <p className="text-sm text-gray-400 font-medium">
            Role: <span className="text-pink-400">{project.role}</span>
          </p>
        </div>

        {/* Description */}
        <p className="text-gray-300 text-sm lg:text-base mb-6 leading-relaxed">
          {project.description}
        </p>

        {/* Highlights */}
        {project.highlights && project.highlights.length > 0 && (
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-[#16f2b3] mb-3 flex items-center gap-2">
              <FaStar className="text-yellow-400" />
              Key Highlights
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {project.highlights.map((highlight, i) => (
                <div
                  key={i}
                  className="bg-violet-500/10 border border-violet-500/20 rounded-lg px-3 py-2 text-xs lg:text-sm text-violet-300 font-medium text-center hover:bg-violet-500/20 transition-colors duration-200"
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
            <h4 className="text-sm font-semibold text-[#16f2b3] mb-3">Features</h4>
            <ul className="space-y-2">
              {project.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-2 text-xs lg:text-sm text-gray-300">
                  <FaCheckCircle className="text-green-400 mt-1 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Tech Stack */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-[#16f2b3] mb-3">Tech Stack</h4>
          <div className="flex flex-wrap gap-2">
            {project.tools.map((tool, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-gradient-to-r from-pink-500/10 to-violet-500/10 border border-pink-500/20 rounded-full text-xs lg:text-sm text-pink-300 font-medium hover:from-pink-500/20 hover:to-violet-500/20 transition-all duration-200"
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
              className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-violet-600 to-pink-500 hover:from-pink-500 hover:to-violet-600 px-6 py-3 rounded-lg text-white font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_30px_rgba(168,85,247,0.4)]"
            >
              <FaPlay className="w-5 h-5" />
              <span className="text-base lg:text-lg">{project.launchText}</span>
            </Link>
          </div>
        )}
      </div>

      {/* Bottom Glow Effect */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-violet-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
    </div>
  );
};

export default ProjectCard;