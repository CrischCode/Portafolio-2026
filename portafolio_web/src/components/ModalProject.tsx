import type React from "react";
import type { Project } from "../types";
import { ProjectTechnologies } from "./ProjectTechnologies";
import { IoClose, IoLogoGithub, IoOpenOutline } from "react-icons/io5";

interface Props {
    project: Project | null;
    onClose: () => void;
}

export const ModalProject: React.FC<Props> = (props) => {
    if (!props.project) return null;

    const { project, onClose } = props;

    return (
        <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
            onClick={onClose}
        >
            <div 
                className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    type="button"
                    className="absolute top-4 right-4 z-10 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors cursor-pointer"
                >
                    <IoClose size={20} />
                </button>

                <div className="relative w-full h-64 sm:h-72 bg-gray-100">
                    <img
                        src={project.imageSrc}
                        alt={project.name}
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="p-6 overflow-y-auto flex flex-col gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800">{project.name}</h2>
                        <p className="text-gray-600 mt-2 leading-relaxed text-sm sm:text-base">
                            {project.description}
                        </p>
                    </div>

                    <div>
                        <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
                            Tecnologías
                        </h4>
                        <ProjectTechnologies technologies={project.technologies} />
                    </div>

                    <div className="flex flex-wrap gap-4 pt-4 mt-2 border-t border-gray-100">
                        {project.projectUrl && (
                            <a
                                href={project.projectUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-4 py-2 bg-sky-500 text-white rounded-xl font-medium text-sm hover:bg-sky-600 transition-colors"
                            >
                                <IoOpenOutline size={18} />
                                Ver Demo
                            </a>
                        )}
                        {project.githubUrl && (
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-xl font-medium text-sm hover:bg-gray-800 transition-colors"
                            >
                                <IoLogoGithub size={18} />
                                Ver Código en GitHub
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};