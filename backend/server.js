import express from "express";
import cors from "cors";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get("/",(req,res)=> {
    res.send("Backend is running");

});

app.post("/constact", (req, res) => {
    const {name, email, message} = req.body;

    console.log("message received:");
    console.log(name,email,message);

    res.json({ message: "Message received successfully!"});

});

app.listen(PORT, () => {
    console.log(`server running at http://localhost:${PORT}`);
});
