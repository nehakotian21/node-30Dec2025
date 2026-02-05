import express from "express";
import dotenv from "dotenv";
import errorHandling from "./middlewares/error.middleware";
import cors from "cors"

dotenv.config();
const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());
app.use(cors({
    origin : ["http://localhost:3000/", "http://127.0.0.1:5500"]
}))

app.get("/", (req, res) => {
  return res.status(200).send("🚀 Server STARTED !!!");
});

// app.get("/check", (req, res) => {
//   try {
//     const num = Math.ceil(Math.random() * 10);
//     if (num <= 5) {
//         return res.status(200).send("Welcome")
//     } else {
//         const err = new Error("Random number greater than 5")
//         err.statusCode = 401
//         throw err;
//     }
//   } catch (err) {
//     console.log("🚨 ERROR:", err)
//     return res.status(500).json({
//         message: err.message || "Something went wrong",
//         success: false
//     })
//   }
// });

app.get("/check", (req, res) => {
    const num = Math.ceil(Math.random() * 10);
    if (num <= 5) {
        return res.status(200).send("Welcome")
    } else {
        const err = new Error("Random number greater than 5")
        err.statusCode = 401
        throw err;
    }


});

app.use(errorHandling);

app.listen(PORT, () => {
  console.log(`🚀 Server running on PORT ${PORT}`);
});


