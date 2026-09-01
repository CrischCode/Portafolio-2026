import { useState } from "react";
import { GridExperince, Header, Navigation } from "./components";
import { personalInfo, tabs, education } from "./constants"; 
import { GridProjects } from "./components/GridProjects";
import { ModalProject } from "./components/ModalProject";
import type { Project } from "./types";
import { GridSkills } from "./components/GridSkills";
import { Footer } from "./components/Footer";
import { SpaceBackground } from "./components/SpaceBackground";
import { Education } from "./components/Educacion";


function App() {
  const [tabActiveIndex, setTabActiveIndex] = useState<number>(1);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  return (
    <div className="min-h-screen relative"> 
      <main className="container mx-auto py-10 px-4">
        <SpaceBackground />
        <Header personalInfo={personalInfo} />
        <Navigation
          tabs={tabs}
          tabActiveIndex={tabActiveIndex}
          setTabActiveIndex={setTabActiveIndex}
        />
      </main>
      {tabActiveIndex === 1 && (
        <GridProjects setSelectedProject={setSelectedProject} />
      )}
      
      {tabActiveIndex === 2 && (
        <div className="space-y-8 my-6">
          <GridExperince />
        </div>
      )}
      
      {tabActiveIndex === 3 && <GridSkills />}
      {tabActiveIndex === 4 && <Education educationList={education} />}

      {selectedProject && (
        <ModalProject 
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
      <Footer />
    </div>
  );
}

export default App;