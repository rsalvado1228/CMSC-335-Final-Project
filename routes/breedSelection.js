const express = require('express');
const router = express.Router();
const mongoose = require("mongoose");
const path= require("path");
require("dotenv").config({
   path: path.resolve(__dirname, "../credentialsDontPost/.env"),
});

mongoose.connect(process.env.MONGO_CONNECTION_STRING)
.then(()=> console.log("Connected to Mongo"))
.catch((err)=>console.error("Mongo connection error", err));

const favDogSchema = new mongoose.Schema({
         owner: {
            type: String,
            required: true
         },
         favBreed: {
            type: String,
            required: true
         }
      });

      const favDog = mongoose.model("User", favDogSchema);

// http://localhost:3000/dorms
router.get("/", (request, response) => {
    const userName= request.query.userName || "Guest";
     response.render("breedSelection",{ userName, favBreed: ""})
});

//http://localhost:3000/dorms/laplata
router.post("/", async (request, response) => {

    try{
        const breed= request.body.selectedDogs;
         await favDog.create({
          owner: request.body.userName,
         favBreed: breed
      });
    
    response.redirect(`/breedSelection/saved/${encodeURIComponent(breed)}`)
}catch (err){
console.error(err);
response.status(500).send("Failed to save fav breed")

    }
});

router.get("/saved/:breed", async (request, response) => {
try{
    const breed= request.params.breed;
    const entry= await favDog.findOne({favBreed: breed})
     response.render("savedFavBreed",{ 
        userName: entry? entry.owner: (request.query.userName|| "Guest"), 
        favBreed: entry? entry.favBreed: breed
    });

}catch (err){
console.error(err);
response.status(500).send("Failed to load saved breed")

    }
    
});

module.exports = router;