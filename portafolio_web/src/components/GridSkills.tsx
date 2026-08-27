import { skills } from "../constants";

export const GridSkills = () => {
    // Definimos las categorías y los contextos que pertenecen a cada una
    const categories = [
        {
            title: "Lenguajes",
            contexts: ["Language"]
        },
        {
            title: "Frameworks & Librerías",
            contexts: ["Frontend", "Full-Stack", "Backend", "Mobile", "UI/UX", "API", "Framework"]
        },
        {
            title: "Herramientas, Bases de Datos & Cloud",
            contexts: ["Database", "DevOps", "Cloud", "UI Tools", "Animations", "Systems", "Tools"]
        }
    ];

    return (
        <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col items-center space-y-12">
            {categories.map((category, catIndex) => {
                // Filtramos las skills que corresponden a esta categoría
                const filteredSkills = skills.filter(skill => 
                    category.contexts.includes(skill.context)
                );

                if (filteredSkills.length === 0) return null;

                return (
                    <div key={catIndex} className="w-full flex flex-col items-center space-y-4">
                        {/* Título de la sección centrado y con línea decorativa centrada */}
                        <div className="w-full max-w-md text-center">
                            <h3 className="text-xl font-bold text-gray-800 border-b border-gray-200 pb-2">
                                {category.title}
                            </h3>
                        </div>

                        {/* Cuadrícula centrada horizontalmente */}
                        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 justify-center w-full max-w-5xl">
                            {filteredSkills.map(skill => (
                                <div
                                    key={skill.id}
                                    className="p-3 rounded-xl border flex items-center gap-3 shadow-sm hover:shadow-md transition-all mx-auto w-full max-w-[260px]"
                                    style={{
                                        backgroundColor: skill.bgColor,
                                        borderColor: skill.borderColor,
                                    }}
                                >
                                    {/* Icono a la izquierda */}
                                    <div className="flex items-center justify-center shrink-0">
                                        <i className={`${skill.iconClass} text-3xl`} />
                                    </div>

                                    {/* Textos y etiquetas compactos */}
                                    <div className="flex flex-col gap-1 min-w-0">
                                        <p className="text-sm font-bold text-gray-800 truncate">
                                            {skill.technologyName}
                                        </p>
                                        <div className="flex items-center gap-2">
                                            <span className="text-[10px] text-white bg-black px-2 py-0.5 rounded-full">
                                                {skill.level}
                                            </span>
                                            <span className="text-[10px] text-gray-600 font-medium truncate">
                                                {skill.context}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </section>
                    </div>
                );
            })}
        </div>
    );
};