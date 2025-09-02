import {Router} from 'express'
import { sample_foods, sample_tags } from '../data';
import asyncHandler from 'express-async-handler';
import { FoodModel } from '../models/food.model';
import authmiddleware from "../middlewares/auth.middleware"
const router=Router();


router.get("/seed",asyncHandler(
  async(req,res)=>
{
   const foodsCount = await FoodModel.countDocuments();
    if (foodsCount > 0) {
      res.send('Seed is already done!');
      return;
    }

    await FoodModel.create(sample_foods);
    res.send('Seed Is Done!');
}
))

router.get("/",authmiddleware,asyncHandler(async(req,res)=>
{
    const foods=await FoodModel.find();
   const response = foods.map(f => ({
    id: f._id.toString(),  
    name: f.name,
    price: f.price,
    tags: f.tags,
    favorite: f.favorite,
    imageUrl: f.imageUrl
  }));
   res.json(response);
}))
router.get("/search/:searchTerm",authmiddleware,asyncHandler(async(req,res)=>
{
   const searchRegex=new RegExp(req.params.searchTerm,'i')
   const foods=await FoodModel.find({name:{$regex:searchRegex}})
    res.send(foods);
}))

router.get("/tags",authmiddleware,asyncHandler(async (req,res)=>{
   
     const tags = await FoodModel.aggregate([
      {
        $unwind: '$tags',
      },
      {
        $group: {
          _id: '$tags',
          count: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0,
          name: '$_id',
          count: '$count',
        },
      },
    ]).sort({ count: -1 });

    const all = {
      name: 'All',
      count: await FoodModel.countDocuments(),
    };

    tags.unshift(all);
    res.send(tags);
}))

router.get("/tag/:tag",authmiddleware,asyncHandler(async(req,res)=>{
   const foods=await FoodModel.find({tags:req.params.tag})
   const response = foods.map(f => ({
    id: f._id.toString(),  
    name: f.name,
    price: f.price,
    tags: f.tags,
    favorite: f.favorite,
    imageUrl: f.imageUrl
  }));
    res.send(response)
}))

router.get("/:foodId", authmiddleware, asyncHandler(async (req, res) => {
  const food = await FoodModel.findById(req.params.foodId);

  if (!food) {
    res.status(404).json({ message: "Food not found" });
     return;
  }

  const response = {
    id: food._id.toString(),
    name: food.name,
    price: food.price,
    tags: food.tags,
    favorite: food.favorite,
    imageUrl: food.imageUrl
  };

  res.send(food);
}));

export default router;