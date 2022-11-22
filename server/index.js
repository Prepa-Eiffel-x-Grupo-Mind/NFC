// const path = require("path");
const express = require("express");
const corsMiddleware = require("./permissions/cors.js");

const app = express();
// app.set("view engine", "pug");
// app.set("views", path.join(__dirname, "views"));
// app.use("/static", express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", corsMiddleware, (req, res) => {
  return res.status(200).json({ request: req });
});

require("./bootstrap.js")(app);
