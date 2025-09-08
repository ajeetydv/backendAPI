const mongoose = require("mongoose");

// const URI = "mongodb+srv://jeetayyadav284_db_user:Ajeet2191@cluster0.rncurng.mongodb.net/meanapplication?retryWrites=true&w=majority&appName=Cluster0";

const URI = process.env.MONGO_APP;

const connectDb = async ()=>{
    try{
      await mongoose.connect(URI) 
      console.log("connection sucessfull to your db")
    }
    catch(error){
       console.error(error, "Connection failed")
       process.exit(0);
    } 
}  

module.exports = connectDb;