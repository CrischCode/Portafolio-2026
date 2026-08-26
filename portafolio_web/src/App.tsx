import { useState } from "react";
import { GridExperince, Header, Navigation } from "./components";
import { personalInfo, tabs } from "./constants"; 
import { GridProjects } from "./components/GridProjects";
import { ModalProject } from "./components/ModalProject";
import type { Project } from "./types";

function App() {
  const [tabActiveIndex, setTabActiveIndex] = useState<number>(1);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  return (
    <div className="bg-slate-50 min-h-screen relative"> 
      <main className="container mx-auto py-10 px-4">
        <Header personalInfo={personalInfo} />
        <Navigation
          tabs={tabs}
          tabActiveIndex={tabActiveIndex}
          setTabActiveIndex={setTabActiveIndex}
        />
        <GridProjects setSelectedProject={setSelectedProject} />
      </main>
      <GridExperince/>

      {selectedProject && (
        <ModalProject 
          project={selectedProject}
          setSelectedProject={setSelectedProject} 
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}

export default App;