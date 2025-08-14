import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    author: {
        type: String,
        required: true,
    },
    publishedYear: {
        type: Number,
        required: true
    },
    availableCopies: {
        type: Number,
        required: true,
        default: 1
    },
    userId: {
        type: mongoose.Schema.ObjectId,
        ref: "User",
        required: true
    }
}, {
    timestamps: {
        updatedAt: false
    },
})


export const BookModel = mongoose.models.Book || mongoose.model("Book", bookSchema)
BookModel.syncIndexes();


