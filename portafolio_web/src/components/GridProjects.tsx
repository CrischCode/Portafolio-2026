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
                    className="flex flex-col gap-2 cursor-pointer relative group overflow-hidden rounded-xl shadow-sm" 
                    onClick={() => setSelectedProject(project)}
                    key={project.id}
                >
                    <div className="flex items-center justify-center inset-0 absolute transition-all duration-300 group-hover:bg-black/60 z-10">
                        <p className="text-balance text-center text-white text-xl font-bold hidden group-hover:block"> 
                            {project.name}
                        </p>
                    </div>
                    <img 
                        src={project.imageSrc} 
                        alt={project.name}
                        className="object-cover w-full h-64 md:h-[350px] lg:h-[400px] transition-transform duration-300 group-hover:scale-105" 
                    />
                </div>
            ))}
        </section>
    );
};