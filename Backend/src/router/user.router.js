import express from "express"
import { register,login } from "../controllers/user.controller.js"
import {chatWithAI} from "../controllers/chat.controller.js"

const router =express.Router()

router.post("/register",register)
router.post("/login",login)
router.post("/chat",chatWithAI)





export default router