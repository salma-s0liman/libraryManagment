import mongoose from "mongoose";


export const roleEnum = {
    member: "member",
    admin: "admin"
}

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: { 
            values: Object.values(roleEnum),
            message: `role only allow ${ Object.values(roleEnum) }`
            },
        default: roleEnum.member
    }
}, {
    timestamps: {
        updatedAt: false
    },
})


export const UserModel = mongoose.models.User || mongoose.model("User", userSchema)
UserModel.syncIndexes();


