
const express=require("express");
const router = express.Router();   //to link http methods with the controller functions
const {createEmployee,getAllEmployees,getEmployeeById,updateEmployee,deleteEmployee}=require("../controllers/employee_controller");   ///importing the controller functions to use in this filer

router.post("/create",createEmployee);   ///linking the http post method with the createEmployee 
router.get("/getall",getAllEmployees);   ///linking the http get method with the getAllEmployees
router.get("/getparticular/:id",getEmployeeById);   ///linking the http get method with the getEmployeeById
router.put("/update/:id",updateEmployee);
router.patch("/update/:id",updateEmployee);   ///linking the http put method with the updateEmployee
router.delete("/delete/:id",deleteEmployee);   ///linking the http delete method with the deleteEm
module.exports=router;