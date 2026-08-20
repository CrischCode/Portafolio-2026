import { Header } from "./components/Header";
import { personalInfo } from "./constants";

function App() {
    return (
        <div className="bg-slate-50">
            <main className="container py-10">
                <Header personalInfo={personalInfo} />
            </main>
        </div>
    );
}

export default App;