import express from "express";
import "dotenv/config"
import { ChatGoogle } from "@langchain/google";


const app = express();
const PORT = process.env.PORT || 8000;
app.use(express.json());

// langchain-express setup

app.post("/chat", async(req, res) =>{
    const {prompt} = req.body;
    const ai  = new ChatGoogle({
      model:  "gemini-3.5-flash",
      temperature: 0.7,

    })
    const response = await ai.invoke([
       {
        role: "system",
        content: "You are a helpful assistant that provides information and answers questions based on the user's input."
      },
      {
        role: "user",
        content: prompt
      }
    ]);
    return res.json({response: response.content})
})
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
