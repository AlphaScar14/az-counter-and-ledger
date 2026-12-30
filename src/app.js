import express from "express";
const app = express();

app.use(express.json());

app.get("/", (req, res)=> {
    res.json({
        message: "Welcome to AZ Counter & Ledger!",
    });
});

export default app;