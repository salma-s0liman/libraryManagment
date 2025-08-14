import path from "node:path"
import * as dotenv from "dotenv"

dotenv.config({ path: path.join("./src/config/.env.dev") })
console.log(process.env.PORT);

import checkConnection from "./DB/connection.db.js";
import { userRouter } from "./modules/user/user.controller.js";
import { globalErrorHandling } from "./utils/respons.js";
import { bookRouter } from "./modules/book/book.controller.js";


const bootstrap = async (app, express) => {

    app.use(express.json());
    app.use("/users", userRouter);
    app.use("/books", bookRouter)
    await checkConnection()

    app.all("{/*dummy}", (req, res) => {
        return res.status(404).json({ message: `404 url not found ${req.OrignalUrl}` })
    })

    app.use(globalErrorHandling)


}




export default bootstrap