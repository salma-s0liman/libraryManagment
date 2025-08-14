import * as DBService from "../../DB/db.service.js";
import { BookModel } from "../../DB/models/Book.model.js";
import { asyncHandler, successResponse } from "../../utils/respons.js";





export const addBook = asyncHandler(
    async (req, res, next) => {

        const { title, author, publishedYear, availableCopies } = req.body;
        console.log({ title, author, publishedYear, availableCopies });
        
        if(!req.user.role === "admin") {
            return next(new Error("do not allow to add books"))
        }

        const book = await DBService.create({
            model: BookModel,
            data: [
                { title, author, publishedYear, availableCopies, userId: req.user._id }
            ]
        })

        return successResponse({ res, status: 201, data: book })
    }
)

export const getAllBooks = asyncHandler(
    async (req, res, next) => {
        const books = await DBService.find({
            model: BookModel,
            sort: { publishedYear: 1 }
        });

        return successResponse({
            res,
            message: "All Books Sorted by Published Year",
            status: 200,
            data: books
        });
    }
)

export const updateBook = asyncHandler(
    async(req, res, next) => {
        const { id } = req.params;
        const { availableCopies } = req.body;

        const book = await DBService.findByIdAndUpdate({
            model: BookModel,
            id,
            data: { availableCopies }
        });

        return successResponse({
            res,
            message: "Book Updated Successfully",
            status: 200,
            data: book
        });
    }
)
