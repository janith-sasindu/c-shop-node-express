import express from "express";
import { createUser, loginUser, getUser } from "../controller/userController.js";

const userrouter = express.Router();

userrouter.post("/", createUser);
///
userrouter.get("/", getUser);
///
userrouter.get("/", loginUser);

userrouter.post("/login", loginUser);

export default userrouter;
