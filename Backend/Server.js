const express=require("express")
const mongoose=require("mongoose")
const parser=require("body-parser")
const dotenv=require("dotenv")
const cors=require("cors")
const router=require("./Router/BookRouter")


const app=express()
app.use(parser.json())
app.use(cors())
dotenv.config()
port=process.env.PORT||5000
key=process.env.MONGO_URL

mongoose.connect(key)

.then(()=>{
      console.log("Mongo-DB connected!!!")
})
.catch((e)=>{
      console.log("Connection Error"+e);
      
})

app.use(router)

app.listen(port,()=>{
      console.log("Server started at port:"+port)
})

