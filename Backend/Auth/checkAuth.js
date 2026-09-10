import { jwtSecret } from "../config.js";
import jwt from "jsonwebtoken";
const checkAuth = (req, res, next) => {
    try {
        const token = req.headers.authorization.split(" ")[1]
        jwt.verify(token, jwtSecret);
        next();
    } catch (error) {
        res.status(401).send("Unauthorized access prohibited.");
    }
}
export default checkAuth