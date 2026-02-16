
const mongoose=require("mongoose");

const mongoURL="mongodb://localhost:27017/BCAQuickBite";

function connectDB(){
mongoose.connect(mongoURL)
.then(function(){
    console.log("mongoDB Database connected successfully");
})
.catch(function(error){
    console.log("Failed to connect mongoDB database:", error);
});
}

module.exports=connectDB;