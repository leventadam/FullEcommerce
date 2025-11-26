import { db } from "../../db";
import { productsTable } from "../../db/productSchema";
import { Request,Response } from "express";
import { eq } from "drizzle-orm";
export async function listProducts(req:Request,res:Response){
    try {
      const products = await db.select().from(productsTable);
        res.json(products);
    } 
    catch(err) {res.status(500).send({'message':'list error'});
    }
    
}

export async function getProductsById(req:Request,res:Response){
    try {
      const [product] = await db
      .select()
      .from(productsTable)
      .where(eq(productsTable.id, Number(req.params.id)));
        product? res.json(product) : res.status(404).send({'message':'Product not found'});
        res.json(product);
    } 
    catch(err) {res.status(500).send({'message':'list error'});
    }
}

export async function createProducts(req:Request,res:Response){
    try {
    const [product] = await db
    .insert(productsTable)
    .values(req.body)
    .returning();
    res.status(201).json(product)
    } catch(err){
        console.error(err);
        res.status(500).json({message:'Internal Server Error'});
        return;
    }
    
}
export async function updateProducts(req:Request,res:Response){
    try{
        const [updatedProduct] =await db.update(productsTable).set(req.body).where(eq(productsTable.id, Number(req.params.id))).returning();
        updatedProduct ? res.json(updatedProduct) : res.status(404).send({'message':'Product not found'});
    }
    catch(err){
        res.status(500).send({'message':'update error'});
    }
    
}

export async function deleteProducts(req:Request,res:Response){
    try { 
        const [product] = await db.delete(productsTable).where(eq(productsTable.id, Number(req.params.id))).returning();
        product ? res.status(204).send(): res.status(404).send({'message':'Product not found'});
    } catch(err) {
        res.status(500).send({'message':'delete error'});
    }
   
    ;
}