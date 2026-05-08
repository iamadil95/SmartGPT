
import express from "express";
import "dotenv/config";
import cors from "cors";
import mongoose from "mongoose";
import chatRoutes from "./routes/chat.js";

const app = express();
const PORT = 8080;

app.use(express.json()); // parse our incoming request
app.use(cors()); //this line is used when frontend is used with backend

app.listen(PORT, () => {
  console.log(`server is running on ${PORT}`);
  connectDB();
});

app.use("/api", chatRoutes);


const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected");
  } catch (err) {
    console.log("Failed to connect to MongoDB:", err);
  }
};
      

// app.post("/test", async(req, res) => {
//   const options = {
  
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//       "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
//     },
//     body: JSON.stringify({
//       model: "gpt-4.1-mini",
//       messages: [{
//         role: "user",
//       content: req.body.message
//       }]
//     }) 
//   };

//   try {
//     const response = await fetch("https://api.openai.com/v1/chat/completions", options);
    
//     const data =  await response.json();
//     // console.log(data.choices[0].message.content);// reply
  
//     res.send(data.choices[0].message);
//   } catch(err) {
//     console.log(err);
//   }
// });


