
import express from 'express';
import Thread from '../models/Thread.js';
const router = express.Router();
import getOpenAIResponse from '../utils/openai.js';
import { get } from 'mongoose';

//test
router.post("/test", async (req, res) => {
    try {
        const thread = new Thread({
            threadId: "123456789",
            title: "Test Thread",
        });
        const response = await thread.save();
        res.send(response);
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Server Error" });
    }
});


//Get all threads
router.get("/thread", async (req, res) => {
    try {
        // Fetch all threads from the database
        const threads = await Thread.find({}).sort({ updatedAt: -1 });
        //descending order of updatedAt..most recent thread will be on top
        res.json(threads);

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: " Error in Fetching Threads" });
    }
});


router.get("thread/:threadId", async (req, res) => {
    const { threadId } = req.params;
    try {
        const thread = await Thread.findOne({ threadId });

        if (!thread) {
            res.status(404).json({ error: "Thread not found" });
        }
        res.json(thread.messages);
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ error: "Error in Fetching Thread" });
    }
});

router.delete("/thread/:threadId", async (req, res) => {
    const { threadId } = req.params;
    try {
        const deletedThread = await Thread.findOneAndDelete({ threadId });

        if (!deletedThread) {
            res.status(404).json({ error: "Thread not found" });
        }
        res.status(200).json({ message: "Thread deleted successfully" });


    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Error in Deleting Thread" });
    }
});

router.post("/chat", async (req, res) => {

    const { threadId, message } = req.body;

    if (!threadId || !message) {
        return res.status(400).json({ error: "threadId and message are required" });
    }
    try {
        let thread = await Thread.findOne({ threadId });
        //create new thread if threadId does not exist
        if (!thread) {
            thread = new Thread({
                threadId,
                title: message,
                messages: [{ role: "user", content: message }],
            });
        } else {
            thread.messages.push({ role: "user", content: message });
        }

        const assistantReply = await getOpenAIResponse(message);

        thread.messages.push({ role: "assistant", content: assistantReply });
        thread.updatedAt = new Date();
        await thread.save();
        res.json({ reply: assistantReply }); //sending it to frontend
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Error in processing chat" });
    }
});

export default router;