import { useState } from "react";
import { Header, Navigation } from "./components";
import { personalInfo, tabs } from "./constants"; 

function App() {
  const [tabActiveIndex, setTabActiveIndex] = useState<number>(1);
  
  return (
    <div className="bg-slate-50 min-h-screen"> 
      <main className="container mx-auto py-10 px-4">
        <Header personalInfo={personalInfo} />
        <Navigation
          tabs={tabs}
          tabActiveIndex={tabActiveIndex}
          setTabActiveIndex={setTabActiveIndex}
        />
      </main>
    </div>
  );
}

export default App;