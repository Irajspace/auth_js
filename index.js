const express = require('express');
const app = express();
const jwt = require('jsonwebtoken');
const connect = require('./db.js');
const { User } = require('./model.js');

app.use(express.json());
app.use(express.static("public"));
const secretKey = 'secretKey';

function signin(req, res, next) {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).send('username and password required');
  }
  next();
}
app.get("/", (req, res) => {
  res.redirect("/app.html");
});
async function adduser(req, res, next) {
  const { username, password } = req.body;
  await User.create({ username, password });
  next();
}

app.post('/signin', signin, adduser, (req, res) => {
  const token = jwt.sign(
    { username: req.body.username },
    secretKey
  );
  res.json({ token }); // 👈 sending token
});

function verify(req, res, next) {
  try {
    const token = req.headers.authorization.split(' ')[1];
    jwt.verify(token, secretKey);
    next();
  } catch {
    res.status(401).send('invalid token');
  }
}

app.get('/add_todo', verify, (req, res) => {
  res.send("todo route");
});

async function startServer() {
  await connect();
  app.listen(3000, () => {
    console.log("Server running on port 3000");
  });
}

startServer();
