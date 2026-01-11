import React from "react";
import { FaGithub } from "react-icons/fa";

const ProjectCard = ({ title, main, image }) => {
  return (
    <div className="p-3 md:p-6 flex flex-col w-80 bg-[#0c0e19] shadow-xl shadow-slate-900 rounded-2xl">
      
      {image && (
        <img className="p-4 rounded-xl" src={image} alt={title} />
      )}

      <h3 className="px-4 text-xl md:text-2xl font-bold leading-normal">
        {title}
      </h3>

      <p className="px-4 text-sm md:text-base leading-tight py-2">
        {main}
      </p>

      <div className="mt-2 p-2 md:p-4 flex gap-2 md:gap-4">
        <a
          href="https://github.com/sahilpanwalkar02-eng"
          target="_blank"
          className="text-white hover:opacity-80 hover:scale-110 transition-all duration-300"
        >
          <FaGithub size={28} />
        </a>
      </div>
    </div>
  );
};

export default ProjectCard;
