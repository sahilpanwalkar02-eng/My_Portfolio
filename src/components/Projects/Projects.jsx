import React from "react"
import ProjectCard from "./ProjectCard"

const Projects = () => {
  return (
    <div id="Projects" className="p-10 md:p-24 text-white">
      <h1 className="text-2xl md:text-4xl font-bold">Projects</h1>

      <div className="py-12 px-8 flex flex-wrap gap-5">
        <ProjectCard
          title="Virtual Museum Tour Website"
          main="A Virtual Museum Tour website built using React.js and component libraries."
        />

        <ProjectCard
          title="YouTube Clone"
          main="A YouTube clone built with modern React and UI libraries."
        />

        <ProjectCard
          title="Netflix Clone"
          main="A Netflix-style UI built using Next.js and reusable components."
        />
      </div>
    </div>
  )
}

export default Projects
