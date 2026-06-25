require('dotenv').config();

const express = require('express');
const path = require('path');


const app = express();
const port = process.env.PORT;

app.use(express.static(path.join( __dirname, 'public')));

app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} - ${new Date}`);
  next();
});
app.use((err, req, res, next) => {
  console.err(err.stack);
  res.status(500).json({error: "Something went wrong"});
});


app.get('/', (req, res) => {
  res.send('My Week 2 API')
});

app.post('/user', (req, res) => {
  const { name, email } = req.body; 
  if (!name) return res.status(400).send("Name is required!");
  if (!email) return res.status(400).send("Email is required!");
    res.json({ message: `Hello, ${name}, Your email is ${email}`})
});

app.get('/user/:id', (req, res) => {
  const id = req.params.id
  res.send(`User ${id} profile`)
});

app.get('/about', (req, res) => {
  res.sendFile((path.join( __dirname, 'view', 'about.html')))
});

app.get('/fail', (req, res) => {
  throw new Error("Ooops");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});