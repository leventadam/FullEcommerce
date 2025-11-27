import { Router } from "express";
import { eq } from "drizzle-orm";
import { validateData } from "../../validationMiddleware";
import { createUserSchema, loginSchema, usersTable } from "../../db/usersSchema";
import bcrypt from 'bcryptjs';
import { db } from "../../db";


const router = Router();



router.post("/register", validateData(createUserSchema) , async (req,res)=> {
  try {
      const data = req.body;
    const hashedPassword = bcrypt.hashSync(data.password, 10);
    data.password = hashedPassword;
    // Here, you would typically save the user to the database
    const [user] = await db.insert(usersTable).values(data).returning();
    console.log(user);
    res.send(201).json({user });
    
  } catch (error) {
    res.status(500).send( "Internal Server Error" );
  }
});
router.post("/login", validateData(loginSchema), async (req,res)=>{
    try {
        const {email, password} = req.body;
        const [user] = await db.select().from(usersTable).where(eq(usersTable.email,email));
        user || res.status(401).send("Invalid email orr password");
        const hashedPassword = bcrypt.hashSync(password, 10);
        const passwordMatch = bcrypt.compareSync(hashedPassword, user.password);
        passwordMatch || res.status(401).send("Invalid email or password");
        
        console.log(email, hashedPassword, user);
        
    } catch (error) {
         res.status(500).send( "Internal Server Error" );
    }
     
});
 export default router;