const Employee=require("../models/Employee");   ///importing the table from models folder to use in this file


//create employee

const createEmployee=async(req,res)=>{
    try {
        const {name,email,phone,address}=req.body;   ///getting the data from the request body
        const employee=new Employee({name,email,phone,address});   ///creating a new employee object with the data from the request body
        await employee.save();   ///saving the employee object to the database
        res.status(200).json(employee);   ///sending the response with the employee object

    }
    catch(error){
        res.status(400).json({message:error.message});   ///sending the response with the error message
    }
}



const getAllEmployees=async(req,res)=>{
    try{
        const employees=await Employee.find();   ///getting all the employees from the database
        res.status(200).json(employees);   ///sending the response with the employees array
    }
    catch(error){
        res.status(400).json({message:error.message});   ///sending the response with the error message
    }
}

const getEmployeeById=async(req,res)=>{
    try{
        const employee=await Employee.findById(req.params.id);   ///getting the employee with the given id from the database
        res.status(200).json(employee);   ///sending the response with the employee object
    }
    catch(error){
        res.status(400).json({message:error.message});   ///sending the response with the error message
    }
}

const updateEmployee=async(req,res)=>{
    try{
        const employee=await Employee.findByIdAndUpdate(req.params.id,req.body,{new:true});  
        res.status(200).json(employee); ///updating the employee with the given id with the data from body

    }
    catch(error){
        res.status(400).json({message:error.message});   ///sending the response with the error message
    }
}

const deleteEmployee=async(req,res)=>{
    try{
        const employee=await Employee.findByIdAndDelete(req.params.id);   ///deleting the employee with the given id from the database
        res.status(200).json(employee);   ///sending the response with the employee object
    }
    catch(error){
        res.status(400).json({message:error.message});   ///sending the response with the error message
    }
}

module.exports={
    createEmployee,
    getAllEmployees,
    getEmployeeById,
    updateEmployee,
    deleteEmployee      
}   