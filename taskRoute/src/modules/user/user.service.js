import * as DBService from "../../DB/db.service.js";
import { roleEnum, UserModel } from "../../DB/models/User.model.js";
import { asyncHandler, successResponse } from "../../utils/respons.js";
import { compareHash, generateHash } from "../../utils/security/hash.security.js";
import { generateToken, getSignature, signatureTypeEnum, tokenTypeEnum } from "../../utils/security/token.security.js";


async function generateLoginToken(user) {

    const signatures = await getSignature({
        signatureLevel: user.role == roleEnum.admin ? signatureTypeEnum.system : tokenTypeEnum.bearer
    })

    const access_token = await generateToken({
        payload: { _id: user._id },
        signature: signatures.accessSignature,
        options: {
            expiresIn: Number(process.env.ACCESS_TOKEN_EXPIRES_IN)
        }
    })

    const refresh_token = await generateToken({
        payload: { _id: user._id },
        signature: signatures.refreshSignature,
        options: {
            expiresIn: Number(process.env.REFRESH_TOKEN_EXPIRES_IN)
        }
    })
    return { access_token, refresh_token }
}

export const register = asyncHandler(
    async (req, res, next) => {

        const { name, email, password, role } = req.body;

        if (await DBService.findOne({
            model: UserModel,
            filter: { email }
        })) {
            return next(new Error("Email is already Exist", { cause: 409 }))
        }

        const hashPassword = await generateHash({plainText: password})
        const user = await DBService.create({
            model: UserModel,
            data: [
                { name, email, password: hashPassword, role }
            ]
        })

        return successResponse({ res, status: 201, data: user })
    }
)

export const login = asyncHandler(
    async (req, res, next) => {
        const { email, password } = req.body;
        const user = await DBService.findOne({
            model: UserModel,
            filter: { email }
        })

        if (!user) {
            return next(new Error("User is not exist"))
        }
        console.log(password, user.password);

        if (!await compareHash({ plainText: password, hashValue: user.password })) {
            return next(new Error("In-valid login", { cause: 404 }))
        }

        const tokens = await generateLoginToken(user)

        return successResponse({ res, status: 201, data: tokens })

    }
)

export const profile = asyncHandler(
    async(req, res, next) => {
        const user = await DBService.findById({
            model: UserModel,
            id: req.user._id,
            select: "-password"
        })

        return successResponse({
            res,
            message: "User info",
            status: 200,
            data: user
        })
    }
)
