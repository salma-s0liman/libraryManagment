import joi from "joi"



export const addedValidatationSchema = {
    body: joi.object().keys({
        title: joi.string().min(2).max(20).case("lower").required(),
        author: joi.string().min(2).max(20).case("lower").required(),
        publishedYear: joi.number().positive().min(1700).required(),
        availableCopies: joi.number().min(1).required()
    }).required(),
}

