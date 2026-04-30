import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export function createUser(req, res) {
  const data = req.body;

  const hashedPassword = bcrypt.hashSync(data.password, 10);

  const user = new User({
    email: data.email,
    firstName: data.firstName,
    lastName: data.lastName,
    password: hashedPassword,
    role: data.role,
  });

  user.save().then(() => {
    res.json({
      message: "user created succsesfully",
    });
  });
}
//////
export function getUser(req, res) {

    console.log(req.user) // here we can access the content of token using req.user because we assign content to req.user in index.js file

  User.find().then((details) => {
    res.json(details);
  });
}

/////
export function loginUser(req, res) {
  const email = req.body.email;
  const password = req.body.password;

  User.find({ email: email }).then((findedDetails) => {
    if (findedDetails[0] == null) {
      res.json({
        message: "user not found",
      });
    } else {
      const details = findedDetails[0]; //details is variable can use any name
      const isPasswordCorrect = bcrypt.compareSync(password, details.password); //first password is enterd password when login and secound one is saved password as a hashing

      if (isPasswordCorrect) {
        const payload = {
          //payload is a variable, can use any name for it
          email: details.email,
          firstName: details.firstName, // npm install jsonwebtoken => this is for encryption
          lastName: details.lastName,
          role: details.role,
          isEmailVerified: details.isEmailVerified,
          image: details.image,
        };

        const token = jwt.sign(payload, "secretkey123@4546", {
          expiresIn : "150h"
        }); // give here strong token key

        res.json({
          message: "login succsessful",
          token: token,
        });
      } else {
        res.status(401).json({
          message: "Invalid password",
        });
      }
    }
  });
}
export function isAdmin(req) {
  if (req.user == null) {
    return false;
  }

  if (req.user.role != "admin") {
    return false;
  }
    return true;

}
