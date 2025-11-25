import {Router} from 'express';

//product endpoints
const router =Router();
router.get("",(req,res) =>{
  res.send("ürün listesi");
});

router.get("/:id",(req,res) =>{
  console.log(req.params);
  res.send("tek ürün ");
});

router.post("",(req,res)=>{
  res.send("ürün oluşturuldu");
});

export default router;