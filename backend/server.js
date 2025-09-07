const express = require('express')
const { MongoClient } = require('mongodb');
const app = express()
var cors = require('cors')
const bodyparser=require('body-parser')


const dotenv = require('dotenv');
const bodyParser = require('body-parser');
dotenv.config()
console.log(process.env.MONGO_URI) // remove this after you've confirmed it is working 

const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);


// Database Name
const dbName = 'passop';


const port = 3000
app.use(bodyparser.json())
app.use(cors())

client.connect()

//get all the passwordssssss

app.get('/', async (req, res) => {
    const db = client.db(dbName);
    const collection = db.collection('passwords');
    const findResult = await collection.find({}).toArray();
    res.json(findResult)
})

//Save a passwordddd
app.post('/', async (req, res) => {
    const password=req.body
    const db = client.db(dbName);
    const collection = db.collection('passwords');
    const findResult = await collection.insertOne(password);
    res.send({sucess:true,result:findResult})
})
//delete a password by id
app.delete  ('/', async (req, res) => {
    const password=req.body
    const db = client.db(dbName);
    const collection = db.collection('passwords');
    const findResult = await collection.deleteOne(password);
    res.send({sucess:true,result:findResult})
})

app.listen(port, () => {
    console.log(`Example app listening on port http://localhost:${port}`)
})