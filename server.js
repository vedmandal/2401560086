import express from "express"
import cors from "cors"

import dotenv from "dotenv"

const app=express()

dotenv.config()


app.use(cors())







const PORT=process.env.PORT || 8080

app.listen(PORT,()=>{
    console.log(`server is working ${PORT}`)
})