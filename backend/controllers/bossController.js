async function searchBosses(req, res) {
      const searchQuery = req.query.search || "Vicar Amelia";
  try {
    const url = `https://bloodborne.fandom.com/api.php?action=query&list=search&srsearch=${encodeURIComponent(searchQuery)}&format=json&origin=*`; 
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    const bosses = data.query.search.map((boss) => ({
      name: boss.title,
      snippet: boss.snippet,
    }));

    res.json(bosses);
    } catch (error) {
        res.status(502).json({ error: "Failed to fetch boss data" });
    }
};


module.exports = searchBosses;