require("dotenv").config();
const express = require('express')
const app = express()
const port = 5000

const connectDbs = require('./utils/db')

const cors = require("cors");
const COLLECTION_NAME = 'productinfos';
// let's tackle cors
const corseOptions = {
  // origin: "http://localhost:5173",
  origin: (origin, callback) => {
    // Check if the origin is allowed
    const allowedOrigins = [
      "http://localhost:5175",
      "http://localhost:4173",
      "http://localhost:4200",
      "https://thapatechnical.site",
      "https://www.thapatechnical.site",
    ];
    const isAllowed = allowedOrigins.includes(origin);
    callback(null, isAllowed ? origin : false);
  },
  methods: "GET, POST, PUT, DELETE, PATCH, HEAD",
  credentials: true,
};

app.use(cors(corseOptions));

app.get('/', (req, res) => {
  res.send('Hello World!d fffdddd ddd') 
})

connectDbs().then(()=>{
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
}) 

const productdata = require("./router/product-router")

app.use("/api", productdata);





