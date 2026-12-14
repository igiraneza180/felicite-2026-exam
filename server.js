
const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const calculateBMI = require("./bmi");

app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files
app.use(express.static("public"));

// GET: Home page
app.get("/", function(req, res) {
    res.sendFile(__dirname + "/index.html");
});

// GET: BMI chart
app.get("/chart", function(req, res) {
    res.sendFile(__dirname + "/chart.html");
});

// POST: Calculate BMI
app.post("/", function(req, res) {
    const weight = parseFloat(req.body.weight);
    const height = parseFloat(req.body.height);

    try {
        const BMI = calculateBMI(weight, height);

        res.send(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>BMI Calculator Result</title>
            </head>
            <body style="text-align:center; font-family:Arial;">
                <h2>Your Calculated BMI is ${BMI}</h2>
                <a href="/">Calculate Again</a>
                <br><br>
                <a href="/chart">View BMI Chart</a>
            </body>
            </html>
        `);

    } catch (error) {
        res.status(400).send(error.message);
    }
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, function() {
    console.log(`Listening at port ${PORT}`);
});

