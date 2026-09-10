import express from "express";
import { client } from "../db/db.js";
import checkAuth from "../Auth/checkAuth.js";

const db = client.db(process.env.MONGODB_DATABASE || "blog_demo");
const app = express();
let collection = db.collection("Blogs");
const now = new Date();
const current = now.toLocaleTimeString();

// Create a new blog post.
import bodyParser from "body-parser";
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.post('/addblog', checkAuth, async (req, res) => {
    try {
        const blogModel = {
            title: req.body.title,
            content: req.body.content,
            posted: new Date().toISOString()
        }
        const result = await collection.insertOne(blogModel);
        res.status(201).send(result);
    } catch (error) {
        console.error('Operation failed; inspect configuration and request validity');
        res.status(500).send("Internal server error.");
    }
})

// Read all blogs from the database.
app.get('/blogs', async (_, res) => {
    // app.get('/blogs', checkAuth, async (_, res) => {
    let results = await collection.find({}).toArray();
    res.send(results);
})

// Update a blog.
app.put('/updateblog/:id', checkAuth, async (req, res) => {
    try {
        const query = { _id: new ObjectId(req.params.id) };
        const update = {
            $set: {
                title: req.body.title,
                content: req.body.content,
                posted: new Date().toISOString()
            }
        }
        let result = await collection.updateOne(query, update);
        res.status(201).send(result);
    } catch (error) {
        console.error('Operation failed; inspect configuration and request validity');
        res.status(500).send("Internal server error.");
    }
})

// Delete a blog.
import { ObjectId } from "mongodb";
app.delete('/deleteblog/:id', checkAuth, async (req, res) => {
    try {
        const id = new ObjectId(req.params.id);
        const result = await collection.deleteOne({ _id: id });
        res.status(201).send(result);
    } catch (error) {
        console.error('Operation failed; inspect configuration and request validity');
        res.status(500).send("Internal server error.");
    }
})

export default app