import type { Project } from '../types';
import { projects } from '../constants'; 

interface Props {
    setSelectedProject: (project: Project | null) => void; 
}

export const GridProjects = ({ setSelectedProject }: Props) => { 
    return (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {projects.map(project => (
                <div 
                    className="flex flex-col cursor-pointer relative group overflow-hidden rounded-2xl bg-slate-900/40 backdrop-blur-md border border-slate-700/50 shadow-xl transition-all duration-300 hover:scale-[1.02] hover:border-sky-500/50 hover:shadow-sky-500/10" 
                    onClick={() => setSelectedProject(project)}
                    key={project.id}
                >
                    <div className="relative overflow-hidden w-full h-64 md:h-[300px]">
                        <img 
                            src={project.imageSrc} 
                            alt={project.name}
                            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                            <span className="text-white text-lg font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                Ver detalles 
                            </span>
                        </div>
                    </div>

                    <div className="p-4 flex flex-col gap-1 bg-slate-900/60 border-t border-slate-800/80">
                        <h3 className="text-white font-semibold text-lg tracking-wide group-hover:text-sky-400 transition-colors">
                            {project.name}
                        </h3>
                        <p className="justify-text text-xs text-gray-400 line-clamp-1">
                            {project.description || "Haz clic para explorar el proyecto completo"}
                        </p>
                    </div>
                </div>
            ))}
        </section>
    );
};