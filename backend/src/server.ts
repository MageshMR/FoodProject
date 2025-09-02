import express from 'express'
import cors from 'cors'
import { dbConnect } from './config/database.config'

import foodRouter from './routers/food.router'
import userRouter from './routers/user.router'
import orderRouter from './routers/order.router'

dbConnect();

const app=express();
app.use(express.json())
app.use(cors({
    credentials:true,
    origin:['http://localhost:4200']
}))
// app.use((req, res, next) => {
//   console.log('Headers:', req.headers); 
//   next();
// });



app.use("/api/foods",foodRouter)
app.use("/api/users",userRouter)
app.use("/api/orders",orderRouter)


const PORT=5000
app.listen(PORT,()=>{
    console.log('website to start to listening the port http://localhost:'+PORT)
})
