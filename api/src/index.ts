import express from "express";
import productsRoutes from "./routes/products/index";
const port =3000;
const app = express();

app.get("/", (req, res) => {
  res.send("Hello Worlddfddd");
});


app.use('/products', productsRoutes);
app.listen(3000, () => {
  console.log(`Server is running on port ${port}`);
});
