const express = require("express");
require("dotenv").config();

const app=express();

app.get("/", (req, res)=>{
    res.status(200).json({
        success: true,
        Data: "Hello Everyone"
    })
})

const PORT=process.env.PORT||5000

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})

