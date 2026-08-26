const fs = require("fs");
const path = require("path");

const DOMAIN = "https://youtubetranscript.ilovepdfwork.de";

const pages = [

    {
        file: "youtube-video-to-text.html",
        title: "YouTube Video to Text Generator",
        description: "Convert available YouTube video transcript content into readable text online."
    },

    {
        file: "youtube-video-to-text-generator.html",
        title: "YouTube Video to Text Generator Online",
        description: "Generate readable text from available YouTube transcript content online."
    },

    {
        file: "youtube-video-to-text-converter.html",
        title: "YouTube Video to Text Converter",
        description: "Convert available YouTube transcript information into readable text."
    },

    {
        file: "youtube-video-to-text-online.html",
        title: "YouTube Video to Text Online",
        description: "Get readable text from available YouTube transcript content online."
    },

    {
        file: "youtube-video-text-generator.html",
        title: "YouTube Video Text Generator",
        description: "Generate readable text from available YouTube video transcript information."
    },

    {
        file: "youtube-video-transcriber.html",
        title: "YouTube Video Transcriber Online",
        description: "Work with available transcript information from supported YouTube videos."
    },

    {
        file: "youtube-url-to-text.html",
        title: "YouTube URL to Text Converter",
        description: "Convert available transcript information from a YouTube video URL into readable text."
    },

    {
        file: "youtube-url-to-transcript.html",
        title: "YouTube URL to Transcript",
        description: "Get available transcript information from a supported YouTube video URL."
    },

    {
        file: "youtube-link-to-text.html",
        title: "YouTube Link to Text Converter",
        description: "Convert available YouTube transcript information into readable text."
    },

    {
        file: "youtube-link-to-transcript.html",
        title: "YouTube Link to Transcript",
        description: "Get available transcript information from a YouTube video link."
    },

    {
        file: "youtube-transcript-downloader.html",
        title: "YouTube Transcript Downloader",
        description: "Download available YouTube transcript text for study, notes and research."
    },

    {
        file: "download-youtube-transcript.html",
        title: "Download YouTube Transcript",
        description: "Learn how to generate and download available YouTube transcript text."
    },

    {
        file: "youtube-transcript-online.html",
        title: "YouTube Transcript Online",
        description: "Generate and read available YouTube transcripts online."
    },

    {
        file: "youtube-transcript-extractor.html",
        title: "YouTube Transcript Extractor",
        description: "Extract available transcript text from supported YouTube videos."
    },

    {
        file: "youtube-transcript-tool.html",
        title: "YouTube Transcript Tool",
        description: "Use a simple online tool to work with available YouTube transcript content."
    },

    {
        file: "youtube-transcript-without-timestamps.html",
        title: "YouTube Transcript Without Timestamps",
        description: "Read available YouTube transcript text without unnecessary timestamp formatting."
    },

    {
        file: "how-to-get-youtube-transcript.html",
        title: "How to Get a YouTube Transcript",
        description: "Learn how to get available transcript text from a YouTube video."
    },

    {
        file: "how-to-download-youtube-transcript.html",
        title: "How to Download a YouTube Transcript",
        description: "Learn how to download available transcript text from YouTube videos."
    },

    {
        file: "how-to-convert-youtube-video-to-text.html",
        title: "How to Convert YouTube Video to Text",
        description: "Learn how to convert available YouTube transcript information into text."
    },

    {
        file: "how-to-transcribe-youtube-video.html",
        title: "How to Transcribe a YouTube Video",
        description: "Learn how to work with available YouTube transcript information."
    },

    {
        file: "how-to-copy-youtube-transcript.html",
        title: "How to Copy YouTube Transcript",
        description: "Learn how to copy available transcript text from a YouTube video."
    },

    {
        file: "what-is-youtube-transcript.html",
        title: "What Is a YouTube Transcript?",
        description: "Learn what a YouTube transcript is and how transcript text can be useful."
    },

    {
        file: "youtube-transcript-vs-subtitles.html",
        title: "YouTube Transcript vs Subtitles",
        description: "Understand the difference between YouTube transcripts and subtitles."
    },

    {
        file: "youtube-transcript-for-students.html",
        title: "YouTube Transcript for Students",
        description: "Learn how students can use available YouTube transcripts for study."
    },

    {
        file: "youtube-transcript-for-research.html",
        title: "YouTube Transcript for Research",
        description: "Learn how YouTube transcript text can support research and review."
    },

    {
        file: "youtube-transcript-faq.html",
        title: "YouTube Transcript FAQ",
        description: "Find answers to common questions about YouTube transcripts."
    },

    {
        file: "youtube-transcript-not-working.html",
        title: "YouTube Transcript Not Working",
        description: "Learn common reasons why a YouTube transcript may not be available."
    },

    {
        file: "youtube-transcript-english.html",
        title: "YouTube Transcript in English",
        description: "Work with available English transcript content from supported YouTube videos."
    },

    {
        file: "youtube-transcript-hindi.html",
        title: "YouTube Transcript in Hindi",
        description: "Work with available Hindi transcript content from supported YouTube videos."
    }

];


const css = `

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    font-family: Arial, Helvetica, sans-serif;
    background: #fff5f5;
    color: #222;
    line-height: 1.8;
    font-weight: 600;
}

header {
    background: linear-gradient(135deg, #a90000, #ef1b1b);
    padding: 18px 20px;
}

.nav {
    max-width: 1150px;
    margin: auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
}

.logo {
    color: white;
    text-decoration: none;
    font-size: 24px;
    font-weight: 900;
}

nav {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

nav a {
    color: white;
    text-decoration: none;
    font-weight: 800;
    padding: 7px 10px;
}

.hero {
    background: linear-gradient(135deg, #fff, #ffe5e5);
    text-align: center;
    padding: 70px 20px;
}

.hero h1 {
    color: #a00000;
    font-size: 44px;
    font-weight: 900;
}

.hero p {
    max-width: 800px;
    margin: 20px auto;
    font-size: 18px;
}

.button {
    display: inline-block;
    margin-top: 15px;
    padding: 14px 28px;
    background: #d00000;
    color: white;
    text-decoration: none;
    border-radius: 8px;
    font-weight: 900;
}

.container {
    max-width: 1050px;
    margin: auto;
    padding: 45px 20px;
}

.content {
    background: white;
    padding: 40px;
    border-radius: 14px;
    border: 1px solid #ffdada;
}

h2 {
    color: #a00000;
    font-size: 28px;
    font-weight: 900;
    margin: 35px 0 15px;
}

h3 {
    color: #b00000;
    font-weight: 900;
    margin: 25px 0 10px;
}

p {
    margin-bottom: 17px;
}

ul,
ol {
    margin: 10px 0 20px 30px;
}

li {
    margin-bottom: 8px;
}

.box {
    background: #fff1f1;
    border-left: 5px solid #d00000;
    padding: 20px;
    margin: 30px 0;
}

a {
    color: #b00000;
    font-weight: 900;
}

footer {
    background: #8d0000;
    color: white;
    text-align: center;
    padding: 35px 20px;
}

footer a {
    color: white;
    margin: 0 8px;
    text-decoration: none;
}

@media (max-width: 768px) {

    .nav {
        flex-direction: column;
    }

    .hero h1 {
        font-size: 34px;
    }

    .content {
        padding: 24px;
    }

}

`;


function createPage(page) {

    const html = `<!DOCTYPE html>

<html lang="en">

<head>

<meta charset="UTF-8">

<meta name="viewport"
content="width=device-width, initial-scale=1.0">

<title>${page.title} | YouTube Transcript</title>

<meta name="description"
content="${page.description}">

<meta name="robots"
content="index, follow">

<link rel="canonical"
href="${DOMAIN}/${page.file}">

<meta property="og:title"
content="${page.title}">

<meta property="og:description"
content="${page.description}">

<meta property="og:url"
content="${DOMAIN}/${page.file}">

<meta property="og:type"
content="website">

<style>

${css}

</style>

</head>

<body>


<header>

<div class="nav">

<a class="logo"
href="${DOMAIN}/">

YouTube Transcript

</a>


<nav>

<a href="${DOMAIN}/">
Home
</a>

<a href="youtube-transcript.html">
Transcript
</a>

<a href="youtube-video-to-text.html">
Video to Text
</a>

<a href="youtube-transcript-downloader.html">
Downloader
</a>

<a href="youtube-transcript-faq.html">
FAQ
</a>

</nav>

</div>

</header>



<section class="hero">

<h1>

${page.title}

</h1>

<p>

${page.description}

</p>

<a class="button"
href="${DOMAIN}/">

Open YouTube Transcript Generator

</a>

</section>



<main class="container">

<article class="content">


<h2>

What Is ${page.title}?

</h2>


<p>

${page.title} is designed to help users work with
available transcript information from supported
YouTube videos. Instead of manually searching through
a long video, readable transcript text can make
information easier to review and search.

</p>


<p>

Our YouTube Transcript website provides a simple
workflow. Users can enter a supported YouTube video
URL and process the transcript information that is
available for that video.

</p>



<h2>

How to Use the Tool

</h2>


<ol>

<li>
Open the YouTube video.
</li>

<li>
Copy the video URL.
</li>

<li>
Open our
<a href="${DOMAIN}/">
YouTube Transcript Generator
</a>.
</li>

<li>
Paste the YouTube URL.
</li>

<li>
Start the transcript process.
</li>

<li>
Review the available transcript.
</li>

<li>
Copy or download the available text.
</li>

</ol>



<h2>

Why Use YouTube Transcript Text?

</h2>


<p>

Transcript text can be useful for students,
researchers, content creators and people who prefer
reading information instead of watching an entire
video.

</p>


<p>

A readable transcript can also make it easier to
search for specific words, review important sections
and prepare personal notes.

</p>



<div class="box">

<strong>

Important:

</strong>

<p>

Transcript availability depends on the individual
YouTube video. Some videos may not provide accessible
caption or transcript information.

</p>

</div>



<h2>

YouTube Transcript Features

</h2>


<ul>

<li>
Simple YouTube URL based workflow.
</li>

<li>
Readable transcript output.
</li>

<li>
Copy transcript functionality.
</li>

<li>
Download options where available.
</li>

<li>
Support for available transcript languages.
</li>

<li>
Mobile-friendly website design.
</li>

</ul>



<h2>

Who Can Use YouTube Transcripts?

</h2>


<h3>
Students
</h3>

<p>

Students can use available transcripts as a
supplementary resource for reviewing lectures,
tutorials and educational videos.

</p>


<h3>
Researchers
</h3>

<p>

Researchers can use transcript text to review
interviews, presentations and other publicly available
video material more efficiently.

</p>


<h3>
Content Creators
</h3>

<p>

Creators can use transcripts to review their own
published content, organize ideas and prepare notes.

</p>



<h2>

Frequently Asked Questions

</h2>


<h3>
Does every YouTube video have a transcript?
</h3>

<p>

No. Transcript availability varies between videos
and depends on available captions and other factors.

</p>


<h3>
Can I convert a YouTube video to text?
</h3>

<p>

When transcript information is available, it can be
presented as readable text using the website.

</p>


<h3>
Why is my transcript unavailable?
</h3>

<p>

The required transcript or caption information may
not be accessible for the selected video.

</p>


<h3>
Can I download the transcript?

</h3>

<p>

If download functionality is available on the main
tool, you can use the provided download option.

</p>



<h2>

Explore More

</h2>


<ul>

<li>
<a href="${DOMAIN}/">
YouTube Transcript Generator
</a>
</li>

<li>
<a href="youtube-video-to-text.html">
YouTube Video to Text
</a>
</li>

<li>
<a href="youtube-transcript-downloader.html">
YouTube Transcript Downloader
</a>
</li>

<li>
<a href="how-to-get-youtube-transcript.html">
How to Get YouTube Transcript
</a>
</li>

<li>
<a href="youtube-transcript-faq.html">
YouTube Transcript FAQ
</a>
</li>

</ul>


</article>

</main>



<footer>

<p>

© 2026 YouTube Transcript.
All rights reserved.

</p>


<p>

<a href="${DOMAIN}/">
Home
</a>

|

<a href="about.html">
About
</a>

|

<a href="contact.html">
Contact
</a>

|

<a href="privacy-policy.html">
Privacy Policy
</a>

|

<a href="terms.html">
Terms
</a>

|

<a href="disclaimer.html">
Disclaimer
</a>

</p>

</footer>


</body>

</html>`;


    fs.writeFileSync(
        path.join(__dirname, page.file),
        html,
        "utf8"
    );

    console.log(
        "Created:",
        page.file
    );

}


console.log("");
console.log("====================================");
console.log("YouTube SEO Page Generator");
console.log("====================================");
console.log("");


pages.forEach(createPage);


console.log("");
console.log("====================================");
console.log(`${pages.length} SEO pages created successfully`);
console.log("====================================");
console.log("");