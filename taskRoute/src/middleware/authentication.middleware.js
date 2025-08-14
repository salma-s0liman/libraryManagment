import { asyncHandler } from "../utils/respons.js";
import { decodedToken, tokenTypeEnum } from "../utils/security/token.security.js";

export const authentication = () => {
    return asyncHandler(async (req, res, next) => {
        req.user = await decodedToken({
            authorization: req.headers.authorization,
            tokenType: tokenTypeEnum.access,
            next
        })
        return next()
    })
}


export const authorization = (accessRoles = []) => {
    return asyncHandler(async (req, res, next) => {
        if(!accessRoles.includes(req.user.role)){
            return next(new Error("Not authorized account", {cause: 403}))
        }

        return next()

    })
}
