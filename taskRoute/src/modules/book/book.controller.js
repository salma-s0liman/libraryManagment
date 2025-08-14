import { validation } from "../../middleware/validation.middleware.js";
import * as bookService from "./book.service.js"
import { Router } from "express";
import { addedValidatationSchema} from "./book.validation.js";
import { authentication } from "../../middleware/authentication.middleware.js";




export const bookRouter = Router();
bookRouter.post("/", authentication(), validation(addedValidatationSchema), bookService.addBook)

bookRouter.get("/", authentication(), bookService.getAllBooks)
bookRouter.patch("/:id", authentication(), bookService.updateBook)


