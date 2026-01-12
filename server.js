const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.static("public"));

app.get("/search", async (req, res) => {
  const keyword = req.query.q;
  if (!keyword || keyword.trim() === "") return res.status(400).json({ message: "Keyword required" });

  try {
    const redditUrl = `https://www.reddit.com/search.json?q=${encodeURIComponent(keyword)}&limit=20`;
    const response = await axios.get(redditUrl, { headers: { "User-Agent": "ReddiScope/1.0" } });

    const posts = response.data.data.children.map(item => {
      const data = item.data;
      return {
        title: data.title,
        subreddit: data.subreddit_name_prefixed,
        snippet: data.selftext ? data.selftext.substring(0, 150) + "..." : "No description",
        author: data.author,
        comments: data.num_comments,
        url: `https://www.reddit.com${data.permalink}`
      };
    });

    res.json(posts);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Reddit request failed" });
  }
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
