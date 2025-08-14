import CryptoJS from "crypto-js"

export const generateEncryption = async ({ plainText = "", secretKey = process.env.ENCRUPTION_SECRET } = {}) => {
    return CryptoJS.AES.encrypt(plainText, secretKey)
}

export const decryptEncryption = async ({ cipherText = "", secretKey = process.env.ENCRUPTION_SECRET } = {}) => {
    return CryptoJS.AES.decrypt(cipherText, secretKey).toString(CryptoJS.enc.Utf8)
}