import express, {json, urlencoded} from "express";
import productsRoutes from "./routes/products/index";
import authRoutes from "./routes/auth/index";

const port =3000;
const app = express();
app.use(json());
app.use(urlencoded({extended: false}));



app.use('/products', productsRoutes);
app.use('/auth', authRoutes);
app.listen(3000, () => {
  console.log(`Server is running on port ${port}`);
});
