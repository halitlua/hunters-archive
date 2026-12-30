import {useState} from "react";
import BossCard from "../components/BossCard.jsx";

//bosses array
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

function BossesPage() {
    // Search state
    const [search, setSearch] = useState('');
    // Filter logic
    const filteredBosses = bosses.filter((boss) =>
        boss.name.toLowerCase().includes(search.toLowerCase())
    );
    // JSX

  return (
    <main>
      <h1>Bosses</h1>
      <input
        type="text"
        placeholder="Search for a boss..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
      <div className="boss-grid">
        {filteredBosses.map((boss) => (
          <BossCard key={boss.name} name={boss.name} location={boss.location} />
        ))}
        {filteredBosses.length === 0 && <p>No bosses found</p>}
      </div>
    </main>
  );
}

export default BossesPage;