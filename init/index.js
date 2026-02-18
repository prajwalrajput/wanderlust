const mongoose =require("mongoose")
const initdata = require("./data.js")
const listing =require("../models/listing.js")
main().then(()=>{console.log("DB Connected ")}).catch(err => console.log(err));

async function main() {
  // await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
  await mongoose.connect('mongodb+srv://prajwalrajput:pajuraj05@cluster0.ptof3fv.mongodb.net/?appName=Cluster0');

}

const initDB= async()=>{
    await listing.deleteMany({});
    initdata.data= initdata.data.map((obj)=>({
      ...obj, owner: "6995ca36dcc0658a51f87236"
    }))
    await listing.insertMany( initdata.data)
    console.log("data is initionalized")
}

initDB();