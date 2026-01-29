const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const review= require("./review.js");
const user = require("./user.js")


// main().then(()=>{console.log("DB Connected ")}).catch(err => console.log(err));

// async function main() {
//   await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
// }

const listingSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    description: String,
    image: {
        filename: { type: String },
        url: {
            type: String,
            set: (v) => v === "" ? "https://www.google.com/imgres?imgurl=..." : v
        }
    },

    price: Number,
    location: String,
    country: String,
    reviews:[
       {
            type: Schema.Types.ObjectId,
            ref:"review"
       } 
    ],
    owner: {
        type: Schema.Types.ObjectId,
        ref:"user"
    }
});




const listing = mongoose.model("listing", listingSchema);


module.exports = listing;
