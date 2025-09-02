import { Router } from "express";
import jwt from "jsonwebtoken";
import { sample_users } from "../data";
import asyncHandler from 'express-async-handler';
import { User, UserModel } from "../models/user.model";
import bcrypt from 'bcryptjs';

import authmiddleware from "../middlewares/auth.middleware"

const router=Router()



router.get("/profile",authmiddleware,(req,res)=>{
    res.send("your are authorizzed user")
})



router.get("/seed",asyncHandler(
  async(req,res)=>
{
   const userCount = await UserModel.countDocuments();
    if (userCount > 0) {
      res.send('Seed is already done!');
      return;
    }

    await UserModel.create(sample_users);
    res.send('Seed Is Done!');
}
))

router.post("/login", asyncHandler(
  async (req, res) => {
    const {email, password} = req.body;
    const user = await UserModel.findOne({email});
  
     if(user && (await bcrypt.compare(password,user.password))) {
     res.status(201).json({
      id: user._id,
      name: user.name,
      email: user.email,
      address: user.address,
      isAdmin: user.isAdmin,
      token: generateTokenResponse(user),   
    });
     }
     else{
       res.status(400).send("Username or password is invalid!");
     }
  
  }
))
//Register
router.post('/register', asyncHandler(
  async (req, res) => {
    const {name, email, password, address} = req.body;
    const user = await UserModel.findOne({email});
    if(user){
      res.status(409)
      .send('User is already exist, please login!');
      return;
    }
     const encryptedPassword = await bcrypt.hash(password, 10);

    const newUser:User = {
      id:'',
      name,
      email: email.toLowerCase(),
      password:encryptedPassword,
      address,
      isAdmin: false
    }
    const dbUser = await UserModel.create(newUser);
    res.status(201).json({
      id: dbUser._id,
      name: dbUser.name,
      email: dbUser.email,
      address: dbUser.address,
      isAdmin: dbUser.isAdmin,
      token: generateTokenResponse(dbUser),   
    });
  }
))

const generateTokenResponse=(user:any)=>
{
    const token=jwt.sign({id:user.id,email:user.email,isAdmin:user.isAdmin},"SomeRandomText",{
        expiresIn:"30d"
    })

    user.token=token;
    return user.token

}

export default router;
