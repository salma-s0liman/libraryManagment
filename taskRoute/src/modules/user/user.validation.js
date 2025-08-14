import joi from "joi"
import { roleEnum } from "../../DB/models/User.model.js"


export const registerValidatationSchema = {
    body: joi.object().keys({
        name: joi.string().min(2).max(20).case("lower").required().messages({
            "any-required": "Name is required"
        }),
        email: joi.string().email().required(),
        password: joi.string().pattern(new RegExp(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/)).required(),
        confirmPassword: joi.string().valid(joi.ref("password")).required(),
        role: joi.string().valid(...Object.values(roleEnum)).required()
    }).required(),
}

