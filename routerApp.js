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

app.use("/welcome", welcome);  


app.use("/breedSelection", breedSelection);  
app.use("/", (request, response) => {
   response.send("/ in routerApp.js ");
 });

console.log(`Server listening on port ${portNumber}`)
const homeURL = `http://localhost:${portNumber}`;

const welcomeURL = `${homeURL}/welcome`;

console.log(welcomeURL);




app.listen(portNumber);