const mongoose=require("mongoose")

const schema=  mongoose.Schema(
    {
        name:String,
        email:String,
        password:String
    }
)
 const table=mongoose.model("Signupdata",schema)

 module.exports=table