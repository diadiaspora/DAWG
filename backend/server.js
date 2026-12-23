const path = require("path");
const express = require("express");
const logger = require("morgan");
const app = express();

require("dotenv").config();
console.log("FRONTEND_URL:", process.env.FRONTEND_URL);
console.log("SECRET loaded:", Boolean(process.env.SECRET));

require("./db");

app.use(logger("dev"));

app.use(express.static(path.join(__dirname, "../frontend/dist")));

app.use(express.json());

app.use(require("./middleware/checkToken"));
// API Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/posts", require("./routes/posts"));

app.use("/api/plans", require("./routes/plans"));
app.use("/api/profiles", require("./routes/profiles"));
app.use("/api/blogs", require("./routes/blogs"));

app.use("/api/hoots", require("./routes/hoots"));
app.use("/api/categories", require("./routes/categories"));

app.use("/api/pets", require("./routes/pets"));
app.use("/api/gallerys", require("./routes/gallerys"));
app.use("/api/orders", require("./routes/orders"));
app.use("/api/google-drive", require("./routes/googleDrive"));

app.get("/*splat", function (req, res) {
  res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`The express app is listening on ${port}`);
});
