import express from "express"
import { createuser, getallUser } from "../controllers/usercontrollers.js"
import { midle } from "../middlewares/middleware.js/usermiddleware.js"

const  routing = express.Router()

routing.get("/get",midle,getallUser)
routing.post("/create",createuser)
export default routing