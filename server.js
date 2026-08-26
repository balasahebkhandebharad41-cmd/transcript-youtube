const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");
const { YoutubeTranscript } = require("youtube-transcript");

const app = express();

/*
==================================================
PRODUCTION CONFIGURATION
==================================================
*/

const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";
const ROOT_DIR = __dirname;

app.set("trust proxy", 1);

/*
==================================================
MIDDLEWARE
==================================================
*/

app.use(
    cors({
        origin: true,
        methods: ["GET", "POST", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"]
    })
);

app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));

/*
==================================================
HEALTH CHECK
==================================================
*/

app.get("/ping", (req, res) => {
    res.status(200).json({
        success: true,
        message: "YouTube Transcript Server is working",
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV || "production"
    });
});

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "YouTube Transcript API is running"
    });
});

/*
==================================================
STATIC FILES
==================================================
*/

app.use(
    express.static(ROOT_DIR, {
        index: "index.html",
        extensions: ["html"]
    })
);

/*
==================================================
HOMEPAGE
==================================================
*/

app.get("/", (req, res) => {
    const indexPath = path.join(ROOT_DIR, "index.html");

    if (!fs.existsSync(indexPath)) {
        return res.status(404).send("index.html not found");
    }

    res.sendFile(indexPath);
});

/*
==================================================
ROBOTS.TXT
==================================================
*/

app.get("/robots.txt", (req, res) => {
    const robotsPath = path.join(ROOT_DIR, "robots.txt");

    if (!fs.existsSync(robotsPath)) {
        return res
            .status(404)
            .type("text/plain")
            .send("robots.txt not found");
    }

    res.type("text/plain");
    res.sendFile(robotsPath);
});

/*
==================================================
SITEMAP.XML
==================================================
*/

app.get("/sitemap.xml", (req, res) => {
    const sitemapPath = path.join(ROOT_DIR, "sitemap.xml");

    if (!fs.existsSync(sitemapPath)) {
        return res
            .status(404)
            .type("text/plain")
            .send("sitemap.xml not found");
    }

    res.type("application/xml");
    res.sendFile(sitemapPath);
});

/*
==================================================
YOUTUBE VIDEO ID EXTRACTOR
==================================================
*/

function extractVideoId(inputUrl) {
    try {
        const parsed = new URL(inputUrl.trim());

        const hostname = parsed.hostname
            .toLowerCase()
            .replace(/^www\./, "");

        /*
        youtu.be/VIDEO_ID
        */

        if (hostname === "youtu.be") {
            const id = parsed.pathname
                .split("/")
                .filter(Boolean)[0];

            return id || null;
        }

        /*
        youtube.com/watch?v=VIDEO_ID
        */

        if (hostname === "youtube.com") {
            const videoId = parsed.searchParams.get("v");

            if (videoId) {
                return videoId;
            }

            /*
            youtube.com/shorts/VIDEO_ID
            */

            const shortsMatch = parsed.pathname.match(
                /^\/shorts\/([^/?]+)/
            );

            if (shortsMatch) {
                return shortsMatch[1];
            }

            /*
            youtube.com/embed/VIDEO_ID
            */

            const embedMatch = parsed.pathname.match(
                /^\/embed\/([^/?]+)/
            );

            if (embedMatch) {
                return embedMatch[1];
            }

            /*
            youtube.com/live/VIDEO_ID
            */

            const liveMatch = parsed.pathname.match(
                /^\/live\/([^/?]+)/
            );

            if (liveMatch) {
                return liveMatch[1];
            }
        }

        /*
        m.youtube.com
        */

        if (hostname === "m.youtube.com") {
            return parsed.searchParams.get("v") || null;
        }

        return null;
    } catch (error) {
        return null;
    }
}

/*
==================================================
TRANSCRIPT API
==================================================
*/

app.post("/api/transcript", async (req, res) => {
    const startedAt = Date.now();

    try {
        const { url } = req.body || {};

        /*
        Validate URL
        */

        if (!url || typeof url !== "string") {
            return res.status(400).json({
                success: false,
                error: "YouTube URL required"
            });
        }

        /*
        Extract Video ID
        */

        const videoId = extractVideoId(url);

        if (!videoId) {
            return res.status(400).json({
                success: false,
                error: "Invalid YouTube URL"
            });
        }

        console.log("----------------------------------------");
        console.log("YouTube Transcript Request");
        console.log("Video ID:", videoId);
        console.log("----------------------------------------");

        /*
        Fetch transcript
        */

        const transcript =
            await YoutubeTranscript.fetchTranscript(videoId);

        /*
        No transcript
        */

        if (!Array.isArray(transcript) || transcript.length === 0) {
            return res.status(404).json({
                success: false,
                error:
                    "Transcript is not available for this YouTube video."
            });
        }

        /*
        Convert transcript into clean text
        */

        const fullTranscript = transcript
            .map((item) => {
                if (!item) return "";

                return String(item.text || "");
            })
            .join(" ")
            .replace(/\s+/g, " ")
            .trim();

        if (!fullTranscript) {
            return res.status(404).json({
                success: false,
                error: "Transcript was empty."
            });
        }

        console.log(
            "Transcript fetched successfully."
        );

        console.log(
            "Characters:",
            fullTranscript.length
        );

        console.log(
            "Time:",
            `${Date.now() - startedAt}ms`
        );

        return res.status(200).json({
            success: true,
            transcript: fullTranscript,
            videoId: videoId
        });

    } catch (error) {
        console.error("----------------------------------------");
        console.error("TRANSCRIPT ERROR");
        console.error("----------------------------------------");
        console.error(error);

        let message =
            "Unable to fetch YouTube transcript.";

        const errorText =
            String(error?.message || error || "");

        if (
            errorText.toLowerCase().includes(
                "no transcript"
            )
        ) {
            message =
                "No transcript is available for this video.";
        }

        if (
            errorText.toLowerCase().includes(
                "disabled"
            )
        ) {
            message =
                "Transcript is disabled for this video.";
        }

        return res.status(500).json({
            success: false,
            error: message,
            details:
                process.env.NODE_ENV === "development"
                    ? errorText
                    : undefined
        });
    }
});

/*
==================================================
API 404
==================================================
*/

app.use("/api", (req, res) => {
    res.status(404).json({
        success: false,
        error: "API endpoint not found"
    });
});

/*
==================================================
GENERAL 404
==================================================
*/

app.use((req, res) => {
    res.status(404).send(`
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport"
          content="width=device-width, initial-scale=1.0">

    <title>404 - Page Not Found</title>

    <style>
        body {
            font-family: Arial, sans-serif;
            text-align: center;
            padding: 60px 20px;
        }

        h1 {
            color: #c00000;
        }

        a {
            color: #2563eb;
            text-decoration: none;
        }
    </style>
</head>

<body>

    <h1>404 - Page Not Found</h1>

    <p>
        The requested page does not exist.
    </p>

    <p>
        <a href="/">Go to Homepage</a>
    </p>

</body>
</html>
    `);
});

/*
==================================================
GLOBAL ERROR HANDLER
==================================================
*/

app.use((err, req, res, next) => {
    console.error("GLOBAL SERVER ERROR:", err);

    if (res.headersSent) {
        return next(err);
    }

    res.status(500).json({
        success: false,
        error: "Internal server error"
    });
});

/*
==================================================
START SERVER
==================================================
*/

const server = app.listen(PORT, HOST, () => {
    console.log("");
    console.log("========================================");
    console.log("YouTube Transcript Server");
    console.log("========================================");
    console.log(`PORT: ${PORT}`);
    console.log(`HOST: ${HOST}`);
    console.log(`NODE_ENV: ${process.env.NODE_ENV || "production"}`);
    console.log("");
    console.log("Health:");
    console.log("/ping");
    console.log("");
    console.log("API:");
    console.log("/api/transcript");
    console.log("");
    console.log("Sitemap:");
    console.log("/sitemap.xml");
    console.log("");
    console.log("Robots:");
    console.log("/robots.txt");
    console.log("========================================");
    console.log("");
});

/*
==================================================
SERVER TIMEOUT
==================================================
*/

server.timeout = 120000;
server.keepAliveTimeout = 65000;
server.headersTimeout = 66000;

/*
==================================================
GRACEFUL SHUTDOWN
==================================================
*/

process.on("SIGTERM", () => {
    console.log("SIGTERM received. Shutting down...");

    server.close(() => {
        console.log("Server closed.");
        process.exit(0);
    });
});

process.on("SIGINT", () => {
    console.log("SIGINT received. Shutting down...");

    server.close(() => {
        console.log("Server closed.");
        process.exit(0);
    });
});