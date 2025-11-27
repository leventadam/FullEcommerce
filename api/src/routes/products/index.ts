import {Router} from 'express';
import { listProducts, getProductsById, createProducts, updateProducts, deleteProducts } from './productsController';
import { validateData } from '../../validationMiddleware';
import { z } from 'zod';
import {createInsertSchema, createSelectSchema} from 'drizzle-zod';
import { productsTable } from '../../db/productSchema';;
/* const productSchema = z.object({
    name: z.string().min(1, 'name cannot be empty'),
    description: z.string().optional(),
    price: z.number().min(0, 'price must be non-negative'),
    quantity: z.number().int().min(0, 'stock must be non-negative integer').optional(),
}); */
//product endpoints

const createProductSchema = createInsertSchema(productsTable);

const router =Router();
router.get("/",listProducts);

router.get("/:id",getProductsById);

router.post("/", validateData(createProductSchema) ,createProducts);
router.delete('/:id', deleteProducts);
router.put('/:id', updateProducts);
export default router;