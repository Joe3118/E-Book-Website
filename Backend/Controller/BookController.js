
const table=require("../Model/BookModel")

const Signupdata=async(req,res)=>{
    try{

        const{email}=req.body

        const existingUser = await table.findOne({ email:email });
    if (existingUser) {
      return res.send({ message: "User already exists" });
    }
    else{
             const result=await new table(req.body).save();
             res.send({message:"Signup Successfull !!"})
    }
        
    }
    catch(e){
            res.send({error:e})
    }
}

const Check_email=async(req,res)=>{
try{
 const{email}=req.body

        const existingUser = await table.findOne({ email:email });
        if(existingUser){
            res.send({message:"success"})
        }
        else{
            res.send({message:"fail"})
        }
}
catch(e){
    res.send({error:e})
}
}

module.exports={Signupdata,Check_email}