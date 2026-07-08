
const mongoose=require("mongoose");
const employeeSchema=new mongoose.Schema(                               /// creating the table for employee
    {name:{type:String,required:true},
    email:{type:String,required:true},               // table feilds with their data types and required or not
    phone:{type:Number,required:true},
    address:{type:String,required:true}}

);  
module.exports=mongoose.model("Employee",employeeSchema);  