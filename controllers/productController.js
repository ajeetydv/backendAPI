const Productinfo = require("../models/product-model")


const productinfo = async(req, res)=>{
    try{
      const response = await Productinfo.find();
       if(!response){
         res.status(404).json("Response from Services", {productinfo:"No Service Found"});
     }

      res.status(200).json({productinfo:response});
      return;
    }

    catch(error){
     console.log("error from products", error)

    }
}

const getProductById = async (req, res) => {
  try {
    const id = req.params.id;
    const data = await Productinfo.findOne({ _id: id });
    return res.status(200).json(data);
  } catch (error) {
    next(error);
  }
};

const addProductForm = async (req, res) => {
  try {
    
    const response = req.body;
    console.log(response);
    await Productinfo.create(response);
    return res.status(200).json({ message: "message send successfully" });
  } catch (error) {
    return res.status(500).json({ message: "message not delivered" });
  }
};


const deleteUserById = async (req, res) => {
  try {
    const id = req.params.id;
    await Productinfo.deleteOne({ _id: id });
    return res.status(200).json({ message: "User Deleted Successfully" });
  } catch (error) {
    next(error);
  }
};



const updateUserById = async (req, res) => {
  try {
    const id = req.params.id;
    const updatedUserData = req.body;

    const updatedData = await Productinfo.updateOne(
      { _id: id },
      {
        $set: updatedUserData,
      }
    );
    return res.status(200).json(updatedData);
  } catch (error) {
    next(error);
  }
};




module.exports = {productinfo, getProductById, addProductForm, deleteUserById, updateUserById};