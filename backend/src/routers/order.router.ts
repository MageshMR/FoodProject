import {Router} from'express'
import asyncHandler from 'express-async-handler';
import { OrderModel } from '../models/order.model';
import { OrderStatus } from '../constant/OrderStatus';
import authMiddleware from '../middlewares/auth.middleware';


const router=Router();

router.use(authMiddleware)
router.post('/create',asyncHandler(async(req:any,res:any)=>{
    const requestOrder=req.body;
    if(requestOrder.items.length<=0)
    {
        res.status(404).send('Cart is Empty');
    }
    await OrderModel.deleteOne({
        user:req.user.id,
        status:OrderStatus.NEW
    })
    const newOrder=new OrderModel({...requestOrder,user:req.user.id})
    await newOrder.save();
    res.send(newOrder);
}))


router.get('/newOrderForCurrentUser',asyncHandler(async(req:any,res)=>{
    const order=await getNewOrder(req);
    if(order)
        res.send(order)
    else
        res.status(400).send('Bad Request');
}))


router.get('/pay',asyncHandler(async(req,res)=>{
    const {paymentId}=req.body;
    const order=await getNewOrder(req);
    if(!order)
    {
        res.status(500).send('Bad Request')
        return;
    }
    order.paymentId = paymentId;
    order.status = OrderStatus.PAYED;
    await order.save();
    res.send(order._id);

}))
async function getNewOrder(req:any)
{
    return await OrderModel.findOne({user:req.user.id,status:OrderStatus.NEW});
}
export default router;