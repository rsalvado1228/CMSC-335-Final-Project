const express = require('express');
const router = express.Router();
const mongoose = require("mongoose");
const path= require("path");
/*require("dotenv").config({
   path: path.resolve(__dirname, "../credentialsDontPost/.env"),
});*/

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



function parseBreedFromUrl(imageUrl) {
    const match = imageUrl.match(/\/breeds\/([^/]+)\//);
    if (!match) {
        return { value: "unknown", label: "Unknown Breed" };
    }

    const rawBreed = match[1];
    const label = rawBreed
        .split("-")
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ");

    return { value: rawBreed, label };
}

async function fetchTenRandomDogs() {
    const res = await fetch("https://dog.ceo/api/breeds/image/random/10");
    const data = await res.json();
    const urls = Array.isArray(data.message) ? data.message : [];

    return urls.map((imageUrl, idx) => {
        const { value, label } = parseBreedFromUrl(imageUrl);
        return {
            id: `dog-${idx + 1}`,
            imageUrl,
            value,
            label
        };
    });
}



// http://localhost:3000/dorms
router.get("/", async (request, response) => {
    try {
        const userName = request.query.userName || "Guest";
        const dogs = await fetchTenRandomDogs();
        response.render("breedSelection", { userName, dogs });
    } catch (err) {
        console.error("Failed to fetch random dogs:", err);
        response.status(500).send("Could not load random dog photos");
    }
});

//http://localhost:3000/dorms/laplata
router.post("/", async (request, response) => {
    try {
        const userName = request.body.userName || "Guest";
        const breed = request.body.selectedDogs;

        await favDog.create({
            owner: userName,
            favBreed: breed
        });

        response.redirect(`/breedSelection/saved/${encodeURIComponent(breed)}?userName=${encodeURIComponent(userName)}`);
    } catch (err) {
        console.error(err);
        response.status(500).send("Failed to save fav breed");
    }
});

router.get("/saved/:breed", async (request, response) => {
    try {
        const breed = request.params.breed;
        const userName = request.query.userName || "Guest";
        const entry = await favDog.findOne({ owner: userName, favBreed: breed });

        response.render("savedFavBreed", {
            userName: entry ? entry.owner : userName,
            favBreed: entry ? entry.favBreed : breed
        });
    } catch (err) {
        console.error(err);
        response.status(500).send("Failed to load saved breed");
    }
});

module.exports = router;