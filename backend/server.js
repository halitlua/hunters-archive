const express = require("express");
const app = express();
const PORT = 5000;
const bossRoutes = require("./routes/bossRoutes");

app.use("/api/bosses", bossRoutes); 

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

