import jwt from "jsonwebtoken";
import { UserModel } from "../../DB/models/User.model.js";
import * as DBService from "../../DB/db.service.js"

export const signatureTypeEnum = {
    system: "System",
    bearer: "Bearer"
}

export const tokenTypeEnum = {
    access: "access",
    refresh: "refresh"
}

export const generateToken = async ({
    payload = {},
    signature = process.env.ACCESS_USER_TOKEN_SIGNATURE,
    options = {
        expiresIn: Number(process.env.ACCESS_TOKEN_USER_EXPIRES_IN)
    }
} = {}) => {
    return jwt.sign(payload, signature, options)
}


export const verifyToken = async ({
    token = "",
    signature = process.env.ACCESS_TOKEN_SYSTEM_SIGNATURE,
} = {}) => {
    return jwt.verify(token, signature)
}


export const getSignature = async ({ signatureLevel = signatureTypeEnum.bearer } = {}) => {
    let signatures = { accessSignature: undefined, refreshSignature: undefined }
    switch (signatureLevel) {
        case signatureTypeEnum.system:
            signatures.accessSignature = process.env.ACCESS_TOKEN_SYSTEM_SIGNATURE
            signatures.refreshSignature = process.env.REFRESH_TOKEN_SYSTEM_SIGNATURE
            break;

        default:
            signatures.accessSignature = process.env.ACCESS_TOKEN_USER_SIGNATURE
            signatures.refreshSignature = process.env.REFRESH_TOKEN_USER_SIGNATURE
            break;
    }
    return signatures
}


export const decodedToken = async ({ authorization = "", tokenType = tokenTypeEnum.access, next} = {}) => {
   
        console.log(authorization);
        const [bearer, token] = authorization?.split(" ") || []
        console.log({ bearer, token });


        if (!token || !bearer) {
            return next(new Error("token not exist"))
        }

        const signatures = await getSignature({
            signatureLevel: bearer
        })

        const decode = await verifyToken({
            token,
            signature: tokenType == tokenTypeEnum.access? signatures.accessSignature : signatures.refreshSignature
        })

        const user = await DBService.findById({
            model: UserModel,
            id: decode._id
        })
        if (!user) {
            return next(new Error("user not register", { cause: 404 }))
        }

        return user

    }
