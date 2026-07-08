const express = require("express");
const dotenv = require("dotenv");
const connectDB=require("./config/db.js");
const router=require("./routes/employee_routes");


dotenv.config();

const app = express();
app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
connectDB();


const port = process.env.PORT
app.use("/api/employee",router); 


app.listen(port, () => {
    console.log(`Server is running on ${port}`);
});