import express from "express"
import userRouter from "../router/user.router.js"
import cors from 'cors'


const app=express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }));

app.use("/api/ai",userRouter)


export default app;