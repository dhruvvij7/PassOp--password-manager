const express = require('express')

const { MongoClient } = require('mongodb');
const dotenv = require('dotenv')
const bodyparser = require('body-parser');
const cors = require('cors')
dotenv.config()

// or as an es module:
// import { M ongoClient } from 'mongodb'

// Connection URL
const url = process.env.MONGO_URI ;
const client = new MongoClient(url);

// Database Name
const dbName = 'passop';
const app = express()
const port = process.env.PORT || 3000
client.connect();
app.use(bodyparser.json())
app.use(cors())


// get all the passwords
app.get('/', async (req, res) => {
  const db = client.db(dbName);
  const collection = db.collection('passwords');

  const findResult = await collection.find({}).toArray();
  res.json(findResult)
})


// save a passwords
app.post('/', async (req, res) => {
  const password = req.body
  const db = client.db(dbName);
  const collection = db.collection('passwords');

  const findResult = await collection.insertOne(password);
  res.send({success: true, result: findResult})
})

app.delete('/', async (req, res) => {
  const password = req.body
  const db = client.db(dbName);
  const collection = db.collection('passwords');

  const findResult = await collection.deleteOne(password);
  res.send({success: true, result: findResult})
})


// delete all the passwords


app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})
