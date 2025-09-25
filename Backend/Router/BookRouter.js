const controller=require("../Controller/BookController")
const express=require("express")
const router=express.Router()

router.post("/Signupdata",controller.Signupdata)
router.post("/check-email",controller.Check_email)

module.exports=router