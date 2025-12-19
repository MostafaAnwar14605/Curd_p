const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/node_crud");
        console.log("Database connected");
    } catch (err) {
        console.log(err);
    }
};

module.exports = connectDB;
