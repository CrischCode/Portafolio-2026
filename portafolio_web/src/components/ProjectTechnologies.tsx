import type React from "react";

const techClasses: { [key: string]: string } = {
  React: "devicon-react-original colored",
  TypeScript: "devicon-typescript-plain colored",
  HTML: "devicon-html5-plain colored",
  CSS: "devicon-css3-plain colored",
  JS: "devicon-javascript-plain colored",
  "C#": "devicon-csharp-plain colored",
  ".NET": "devicon-dotnetcore-plain colored",
  BLAZOR: "devicon-blazor-plain colored",
  Docker: "devicon-docker-plain colored",
  MySQL: "devicon-mysql-plain colored",
  Kafka: "devicon-apachekafka-plain colored",
  Firebase: "devicon-firebase-plain colored",
};

export const ProjectTechnologies: React.FC<{ technologies: string[] }> = ({ technologies }) => {
  return (
    <div className="flex flex-wrap gap-2 items-center mt-3">
      {technologies.map((tech) => {
        const matchedKey = Object.keys(techClasses).find(
          (key) => key.toLowerCase() === tech.toLowerCase()
        );
        const iconClass = matchedKey ? techClasses[matchedKey] : null;

        return (
          <div 
            key={tech} 
            className="flex items-center gap-1.5 bg-gray-100 px-3 py-1 rounded-full text-xs font-medium border border-gray-200"
            title={tech}
          >
            {iconClass ? (
              <i className={`${iconClass} text-base`} />
            ) : (
              <span className="w-2 h-2 rounded-full bg-gray-400"></span>
            )}
            <span className="text-gray-700">{tech}</span>
          </div>
        );
      })}
    </div>
  );
};