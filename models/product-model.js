

const { Schema, model } = require("mongoose");

const productSchema =  new Schema({

    name:{
        type:String,
        require:true
    },
    plan:{
      type:String,
        require:true
    },

    price:{
      type:Number,
      require:true
    },
})


const Productinfo = new model("productinfo", productSchema);
module.exports = Productinfo;