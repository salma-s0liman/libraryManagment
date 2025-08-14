import { asyncHandler } from "../utils/respons.js";


export const validation = (schema) => {
  return asyncHandler(
    async (req, res, next) => {

      const validationErrors = [];
      for (const key of Object.keys(schema)) {
        const validationResult = schema[key].validate(req[key], { abortEarly: false });
        if (validationResult.error) {
          validationErrors.push(validationResult.error?.details);
        }
      }

      if (validationErrors.length) {
        return res.status(400).json({
          err_message: "validation error",
          error: validationErrors
        });
      }

      return next();
    }
  );
};
