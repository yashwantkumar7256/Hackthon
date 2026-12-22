import express from "express"
import { register } from "../controllers/user.controller.js"
import {chatWithAI} from "../controllers/chat.controller.js"

const router =express.Router()

router.get("/register",register)
router.post("/chat",chatWithAI)
router.post("/he",(req,res)=>{
    console.log(req.body)

    const {question,userId}=req.body
    console.log("ques",question)
    console.log(userId)
    return res.json("jelo")
})




export default router