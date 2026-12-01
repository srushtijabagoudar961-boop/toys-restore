
const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Frontend connection
app.use(express.static(path.join(__dirname, "../public")));

// Data storage
const dataFolder = path.join(__dirname, "data");
const requestsFile = path.join(dataFolder, "requests.json");

if (!fs.existsSync(dataFolder)) {
    fs.mkdirSync(dataFolder, { recursive: true });
}

if (!fs.existsSync(requestsFile)) {
    fs.writeFileSync(requestsFile, "[]");
}

// Backend health check
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "TOYS RESTORE backend connected successfully!"
    });
});

// Submit restoration request
app.post("/api/requests", (req, res) => {
    const { name, email, toyName, description } = req.body;

    if (!name || !email || !toyName || !description) {
        return res.status(400).json({
            success: false,
            message: "Please complete all required fields."
        });
    }

    try {
        const requests = JSON.parse(
            fs.readFileSync(requestsFile, "utf8")
        );

        const newRequest = {
            id: Date.now().toString(),
            name,
            email,
            toyName,
            description,
            status: "Received",
            createdAt: new Date().toISOString()
        };

        requests.push(newRequest);

        fs.writeFileSync(
            requestsFile,
            JSON.stringify(requests, null, 2)
        );

        res.status(201).json({
            success: true,
            message: "Your restoration request was submitted!",
            request: newRequest
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to save your request."
        });
    }
});

// Get restoration requests
app.get("/api/requests", (req, res) => {
    try {
        const requests = JSON.parse(
            fs.readFileSync(requestsFile, "utf8")
        );

        res.json({
            success: true,
            requests
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to load requests."
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log("----------------------------------");
    console.log("TOYS RESTORE SERVER STARTED");
    console.log(`Website: http://localhost:${PORT}`);
    console.log("----------------------------------");
});
