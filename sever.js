const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// middleware
app.use(express.json());
app.use(express.static("public"));

// survey data (temporary storage)
let surveyResult = {
    chai: 0,
    coffee: 0,
    other: 0
};

// API to submit survey
app.post("/submit", (req, res) => {
    const { drink } = req.body;

    if (surveyResult[drink] !== undefined) {
        surveyResult[drink]++;
        res.json({ message: "Survey submitted successfully" });
    } else {
        res.status(400).json({ message: "Invalid choice" });
    }
});

// API to get results
app.get("/results", (req, res) => {
    res.json(surveyResult);
});

// start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
