const loader = document.getElementById("loader");
const resultsDiv = document.getElementById("results");
const themeBtn = document.getElementById("themeToggle");

// Theme toggle
themeBtn.addEventListener("click", () => {
  const body = document.body;
  const current = body.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  body.setAttribute("data-theme", next);
  themeBtn.textContent = next === "dark" ? "☀️" : "🌙";
});

async function searchPosts() {
  const keyword = document.getElementById("keyword").value.trim();
  resultsDiv.innerHTML = "";

  if (!keyword) {
    resultsDiv.innerHTML = "<p>Please enter a keyword.</p>";
    return;
  }

  loader.classList.remove("hidden");

  try {
    const response = await fetch(`/search?q=${encodeURIComponent(keyword)}`);
    const data = await response.json();

    loader.classList.add("hidden");

    if (data.length === 0) {
      resultsDiv.innerHTML = "<p>No results found.</p>";
      return;
    }

    data.forEach((post) => {
      const div = document.createElement("div");
      div.className = "post";

      div.innerHTML = `
        <h3>${post.title}</h3>
        <p><strong>${post.subreddit}</strong></p>
        <p>${post.snippet}</p>
        <p>👤 ${post.author} | 💬 ${post.comments}</p>
        <a href="${post.url}" target="_blank">View on Reddit</a>
      `;

      resultsDiv.appendChild(div);
    });
  } catch {
    loader.classList.add("hidden");
    resultsDiv.innerHTML = "<p>Failed to fetch data.</p>";
  }
}

// Enter key support
document.getElementById("keyword").addEventListener("keypress", (e) => {
  if (e.key === "Enter") searchPosts();
});
