import { projectsData } from '@/utils/data/projects-data';
import ProjectCard from './project-card';
import Image from 'next/image';

const Projects = () => {

  return (
    <div id='projects' className="section-divider relative z-50">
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
          <span className="section-heading-pill">Featured Project</span>
          <span className="section-heading-line" />
        </div>
      </div>

      <div className="py-8">
        <div className="w-full mx-auto max-w-5xl px-4">
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;