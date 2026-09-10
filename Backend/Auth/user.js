import { jwtSecret } from "../config.js";
import express from "express";
import { client } from "../db/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const db = client.db(process.env.MONGODB_DATABASE || "blog_demo");
const user = express();
let collection = db.collection("Users");

user.post("/signup", async (req, res) => {
    try {
        const hashedPassword = await bcrypt.hash(req.body.password, 10);
        let userModel = {
            name: req.body.name,
            email: req.body.email,
            password: hashedPassword
        }
        const existingUser = await collection.findOne({ email: req.body.email });
        if (existingUser !== null) {
            res.status(409).send("User already exists.");
        } else {
            await collection.insertOne(userModel);

            res.status(200).send({ result: "Welcome " + req.body.name });
        }
    }
    catch (error) {
        console.error('Operation failed; inspect configuration and request validity')
        res.status(401).send("Failed signup attempt.");
    }
})

user.post("/login", async (req, res) => {
    const { name, password } = req.body;
    try {
        const user = await collection.findOne({ name: name });
        if (!user) {
            return res.status(401).send("Ensure name and password are correct.");
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).send("Ensure name and password are correct.");
        }
        else {
            const token = jwt.sign({ name: name }, jwtSecret, { expiresIn: '2h' });
            res.status(200).json({ token });
            
        }
    } catch (error) {
        console.error('Operation failed; inspect configuration and request validity');
        res.status(401).send("Failed login attempt.");
    }
})


export default user;