import { validation } from "../../middleware/validation.middleware.js";
import * as userService from "./user.service.js"
import { Router } from "express";
import { registerValidatationSchema } from "./user.validation.js";
import { authentication } from "../../middleware/authentication.middleware.js";



export const userRouter = Router();
userRouter.post("/register", validation(registerValidatationSchema), userService.register)
userRouter.post("/login", userService.login)
userRouter.get("/profile",authentication(), userService.profile)



