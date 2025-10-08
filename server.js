
require('dotenv').config()
const express = require("express"); //import kiya express ko
const app = express(); // express ke sare properties ko app me store kar diya
const PORT = 4000;

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.get("/twitter", (req, res) => {
  res.send("Welcome to the Twitter page!");
});

app.get("/login", (req, res) => {
  res.send(
    '<h2>Login Page</h2><form><input type="text" placeholder="Username"/><br/><input type="password" placeholder="Password"/><br/><button type="submit">Login</button></form>'
  );
});

app.get("/youtube", (req, res) => {
  res.send("Welcome to the Youtube page");
});
app.listen(process.env.PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
