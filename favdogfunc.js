const path = require("path");
require("dotenv").config({
   path: path.resolve(__dirname, "credentialsDontPost/.env"),
});
const mongoose = require("mongoose");

(async () => {
   try {
      await mongoose.connect(process.env.MONGO_CONNECTION_STRING);

      /* Schema defining structure of a song document */
      /* Valid types: String, Number, Date, Buffer, Boolean, Mixed,
      ObjecdtId, Array, Decimal128, Map */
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
      const fav1 = new favDog({
         owner: "Jeff",
         favBreed: "terrier"
      });

      /* Saving the song */
      await fav1.save();

      /* We can combine the two previous steps into one */
      await favDog.create({
          owner: "Jack",
         favBreed: "terrier"
      });

      /* This one does not have all the fields */
       await favDog.create({
          owner: "Jane",
         favBreed: "terrier"
      });
      /* Retrieving all songs */
      const favDogs = await favDog.find({});
      console.log("Songs\n", favDogs);
   } catch (err) {
      console.error(err);
   } finally {
      mongoose.disconnect();
   }
})();
