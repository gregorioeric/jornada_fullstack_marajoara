import express from "express";
import userController from "../controllers/userController.js";

const userRoute = express.Router();

userRoute.get("/", userController.showUsers);
userRoute.get("/:id", userController.showUserById);
userRoute.post("/", userController.insertUser);
userRoute.put("/:id", userController.updateUser);
userRoute.delete("/:id", userController.deleteUser);

export default userRoute;
