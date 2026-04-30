import express from "express";
import mongoose from "mongoose";
import userRouter from "./routes/userRouter.js";
import jwt from "jsonwebtoken";
import productRouter from "./routes/productRouter.js";

let mongoURI =
  "mongodb+srv://Admin:1234@cluster0.jjk5ve3.mongodb.net/?appName=Cluster0";
mongoose.connect(mongoURI).then(() => {
  console.log("connected to mongoose cluster");
});

let app = express();

app.use(express.json());


app.use((req, res, next) => {
  const authorizationHeader = req.header("Authorization");

  if (authorizationHeader != null) {
    const token = authorizationHeader.replace("Bearer ", "");

    console.log(token);

    jwt.verify(token, "secretkey123@4546", (error, content) => {
      // content is a variable that print the details according to key(can use any name for this and it not define early)

      if (content == null) {
        console.log("invalid token");

        res.json({
          message: "invalid token",
        });

      } else {
        req.user = content; // here we are assigning content to req.user and we can access this in any controller using req.user
        next()
      }
    });
  }

  //   console.log("*************")
  //   console.log(authorizationHeader)

  else {
  next();
  }
});

app.use("/user", userRouter);
app.use("/product", productRouter);  // here we are using product router for product related routes and we can access those routes using /product in postman

app.listen(5000, () => {
  console.log("Server is running");
});
