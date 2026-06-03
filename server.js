const express = require("express");
const logger = require("./middleware/logger");
const postRoutes = require("./routes/postRoutes");

const app = express();

app.use(express.json());
app.use(logger);

app.use("/api/posts", postRoutes);

app.get("/", (req, res) => {
    res.send("Blog API Running...");
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});