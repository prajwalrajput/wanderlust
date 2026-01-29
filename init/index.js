const mongoose =require("mongoose")
const initdata = require("./data.js")
const listing =require("../models/listing.js")
main().then(()=>{console.log("DB Connected ")}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
}

const initDB= async()=>{
    await listing.deleteMany({});
    initdata.data= initdata.data.map((obj)=>({
      ...obj, owner: "6970bb5ce36a1ed5f9022ccc"
    }))
    await listing.insertMany( initdata.data)
    console.log("data is initionalized")
}

initDB();