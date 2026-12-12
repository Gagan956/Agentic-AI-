import express from "express";
import "dotenv/config"
import { ChatGoogle } from "@langchain/google";


const app = express();
const PORT = process.env.PORT || 8000;
app.use(express.json());

// langchain-express setup

app.post("/chat", async(req, res) =>{
    const {prompt} = req.body;
    const ai  = new ChatGoogle("gemini-3.5-flash")
    const response = await ai.invoke(prompt);
    return res.json({response: response.content})
})
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
