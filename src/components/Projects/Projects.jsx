import ProjectCard from "./ProjectCard";

const Projects = () => {
  return (
    <div id="Projects" className="p-10 md:p-24 text-white">
      <h1 className="text-2xl md:text-4xl font-bold">Projects</h1>

      <div className="py-12 px-8 flex flex-wrap gap-5">
        <ProjectCard
          title="Virtual Museum Tour Website"
          main="A Virtual Museum Tour website built using React.js and component libraries."
          image="/assets/Museum.png"
        />

        <ProjectCard
          title="Notes App"
          main="A Notes App built with modern React and UI libraries."
          image="/assets/Notes_app_proj.png"
        />

        <ProjectCard
          title="Card UI Design"
          main="A Card UI built using React.js and reusable components."
          image="/assets/Card_proj.png"
        />
      </div>
    </div>
  );
};

export default Projects;
