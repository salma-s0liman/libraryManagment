import mongoose from "mongoose";


export const statusEnum = {
    borrowed: "borrowed",
    returned: "returned"
}

const transactionSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.ObjectId,
        ref: "User",
        required: true
    },
    bookId: {
        type: mongoose.Schema.ObjectId,
        ref: "Book",
        required: true
    },
    status: {
        type: String,
        enum: { 
            values: Object.values(statusEnum),
            message: `role only allow ${ Object.values(statusEnum) }`
            },
    }
}, {
    timestamps: {
        createdAt: "borrowDate",
        updatedAt: false
    },
})


export const TransactionModel = mongoose.models.Transaction || mongoose.model("Transaction", transactionSchema)
TransactionModel.syncIndexes();


