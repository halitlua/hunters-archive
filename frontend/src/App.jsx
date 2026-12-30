import './App.css'
import WikiSummary from './WikiSummary.jsx'
import BossCard from './components/BossCard.jsx'
import { useState } from 'react';

const bosses = [
  { name: "Cleric Beast", location: "Central Yharnam" },
  { name: "Father Gascoigne", location: "Central Yharnam" },
  { name: "Blood-starved Beast", location: "Old Yharnam" },
  { name: "Vicar Amelia", location: "Cathedral Ward" },
  { name: "Shadow of Yharnam", location: "Forbidden Woods" },
  { name: "Rom, the Vacuous Spider", location: "Moonside Lake" },
  { name: "The One Reborn", location: "Yahar'gul, Unseen Village" },
  { name: "Micolash, Host of the Nightmare", location: "Nightmare of Mensis" },
  { name: "Mergo's Wet Nurse", location: "Nightmare of Mensis" },
  { name: "Gehrman, the First Hunter", location: "Hunter's Dream" },
  { name: "Moon Presence", location: "Hunter's Dream" }
];


function App() {
  const [search, setSearch] = useState('');
  const filteredBosses = bosses.filter((boss) =>
    boss.name.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <main>
      <header className="archive-header">
      <h1>Bloodborne Wiki</h1>
      <p>The Hunter's Archive</p>
      </header>
       <input
        type="text"
        placeholder="Search for a boss..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
      <div className="boss-grid">
      {filteredBosses.length === 0 ? (
        <p>No bosses found.</p>
      ) : (
        filteredBosses.map((boss) => (
          <BossCard key={boss.name} name={boss.name} location={boss.location} />
        ))
      )}
      </div>
      <hr />
      
      <WikiSummary />
    </main>
  );

}

export default App;
