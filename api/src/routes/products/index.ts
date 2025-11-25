import {Router} from 'express';
import { listProducts, getProductsById, createProducts, updateProducts, deleteProducts } from './productsController';
//product endpoints
const router =Router();
router.get("/",listProducts);

router.get("/:id",getProductsById);

router.post("/",createProducts);
router.delete('/:id', deleteProducts);
router.put('/:id', updateProducts);
export default router;