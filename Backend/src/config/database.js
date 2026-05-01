const mongoose = require("mongoose")

async function connnectToDb () {
    try{
       await mongoose.connect(process.env.MONGO_URI)
        console.log("connect To DB");
    }catch(err){
    console.error("DB connection failed:", error.message);
    process.exit(1);  
    }
}

module.exports = connnectToDb