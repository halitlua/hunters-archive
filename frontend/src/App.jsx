import './App.css'
import WikiSummary from './WikiSummary.jsx'
import {Routes, Route} from "react-router";
import BossesPage from "./pages/BossesPage.jsx";
import NavBar from "./components/NavBar.jsx";


function HomePage() {
  return (
    <main>
      <header className="archive-header">
        <h1>Bloodborne Wiki</h1>
        <p>The Hunter's Archive</p>
      </header>

      <hr />

      <WikiSummary />
    </main>
  );
}


function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/bosses" element={<BossesPage />} />
      </Routes>
    </>
  );
}

export default App;
