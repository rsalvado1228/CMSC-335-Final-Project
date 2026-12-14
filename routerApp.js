"use strict";

const express = require("express"); 
const app = express(); 
const portNumber = 3000;

const welcome = require("./routes/welcome");
const breedSelection = require("./routes/breedSelection");
const path = require("path");
app.set("view engine", "ejs");
app.set("views", path.resolve(__dirname, "ejsfiles"));
const bodyParser = require("body-parser");

app.use(express.static(path.join(__dirname, "css")))
app.use(bodyParser.urlencoded({extended:false}));
/* Treating like middleware. Use buildings.js file to handle 
   endpoints that start with /buildings */
app.use("/welcome", welcome);  /* Cannot use buildings.js */

/* Treating like middleware. Use schoolDorms.js file to handle 
   endpoints that start with /dorms.  Examples shows you
   don't have to name file after part of the end point */
app.use("/breedSelection", breedSelection);  /* Not the same name dorms vs schoolDorms */

/* This one cannot be first */
app.use("/", (request, response) => {
   response.send("/ in routerApp.js ");
 });

console.log(`Server listening on port ${portNumber}`)
const homeURL = `http://localhost:${portNumber}`;
console.log(homeURL);

/* buildings URLs */
const welcomeURL = `${homeURL}/welcome`;
//const buildingsIribeURL = `${homeURL}/buildings/iribe`;
console.log(welcomeURL);
//console.log(buildingsIribeURL);

/* dorms URLs */
const breedURL = `${homeURL}/breedSelection`;
//const dormsLaPlataURL = `${homeURL}/dorms/laplata`;
console.log(breedURL);
//console.log(dormsLaPlataURL);

app.listen(portNumber);