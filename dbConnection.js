const mongoose = require("mongoose")
require("dotenv").config()

const uri = process.env.MONGODB

async function makeDbConnection(){
    await mongoose
    .connect(uri)
    .then(() => console.log("connected to database."))
    .catch((error) => console.log("Error occured while connecting to database.", error))
}

module.exports = {makeDbConnection}