import express from "express";

const app = express();

const port = 3000;

app.get("/home", (req, res) => {
  res.sendFile("./views/home.html", { root: __dirname });
});

app.listen(3000, () => {
  console.log(`http://localhost:${port}/`);
});
