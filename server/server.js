const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Lead = require("./models/Lead");


const app = express();


app.use(cors());
app.use(express.json());



mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((err) => console.log(err));




app.get("/", (req,res)=>{

  res.send("LeadFlow CRM Backend Running...");

});





// GET LEADS

app.get("/api/leads", async(req,res)=>{

  try{

    const leads = await Lead.find();

    res.json(leads);

  }catch(error){

    res.status(500).json({
      message:error.message
    });

  }

});






// ADD LEAD

app.post("/api/leads", async(req,res)=>{

  try{

    const newLead = new Lead(req.body);

    const savedLead = await newLead.save();

    res.json(savedLead);


  }catch(error){

    res.status(500).json({
      message:error.message
    });

  }

});







// UPDATE STATUS

app.put("/api/leads/:id", async(req,res)=>{


  try{


    const updatedLead =
      await Lead.findByIdAndUpdate(

        req.params.id,

        {
          status:req.body.status
        },

        {
          new:true
        }

      );


    res.json(updatedLead);



  }catch(error){


    res.status(500).json({
      message:error.message
    });


  }


});







// DELETE LEAD


app.delete("/api/leads/:id", async(req,res)=>{


 try{


  await Lead.findByIdAndDelete(req.params.id);


  res.json({
    message:"Deleted"
  });


 }catch(error){


  res.status(500).json({
    message:error.message
  });


 }


});






const PORT = process.env.PORT || 5000;


app.listen(PORT,()=>{

 console.log(`Server running on http://localhost:${PORT}`);

});