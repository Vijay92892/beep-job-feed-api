
const API_URL = "https://beep-job-feed-api-coral.vercel.app";

const searchInput = document.getElementById("searchInput");
const cityFilter = document.getElementById("cityFilter");
const jobList = document.getElementById("jobList");
const jobCount = document.getElementById("jobCount");

let searchTimeout;
let activeJobsController;

async function loadJobs() {
    // Cancel the previous request to prevent stale results
    if (activeJobsController) {
        activeJobsController.abort();
    }

    const controller = new AbortController();
    activeJobsController = controller;

    const params = new URLSearchParams({
        fresher_only: "true"
    });

    if (cityFilter.value) {
        params.set("city", cityFilter.value);
    }

    if (searchInput.value.trim()) {
        params.set("q", searchInput.value.trim());
    }

    jobList.innerHTML = '<p class="message">Loading opportunities...</p>';

    try {
        const response = await fetch(`${API_URL}/jobs?${params}`, {
            signal: controller.signal
        });

        if (!response.ok) {
            throw new Error("Unable to fetch jobs");
        }

        const jobs = await response.json();

        // Ignore results from an outdated request
        if (controller.signal.aborted) return;

        renderJobs(jobs);

    } catch (error) {
        if (error.name === "AbortError") return;

        console.error("Error loading jobs:", error);
        jobCount.textContent = "";

        jobList.innerHTML = `
            <p class="message">
                Could not load jobs. Please check your connection and try again.
            </p>
        `;
    }
}
function renderJobs(jobs) {
    jobCount.textContent = `${jobs.length} jobs found`;

    if (jobs.length === 0) {
        jobList.innerHTML = `
            <p class="message">No matching jobs found. Try another search.</p>
        `;
        return;
    }

    jobList.innerHTML = jobs.map(job => `
        <article class="job-card">
            <h3>${escapeHTML(job.title)}</h3>
            <p class="company">${escapeHTML(job.company)}</p>

            <div class="job-meta">
                <span>📍 ${escapeHTML(job.city)}</span>
                <span>💼 ${escapeHTML(job.experience)}</span>
                <span>📅 ${escapeHTML(job.posted_on)}</span>
            </div>
        </article>
    `).join("");
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

async function loadCities() {
    try {
        const response = await fetch(`${API_URL}/jobs?fresher_only=true`);

        if (!response.ok) {
            throw new Error("Unable to fetch cities");
        }

        const jobs = await response.json();

        const cities = [...new Set(jobs.map(job => job.city))]
            .filter(Boolean)
            .sort();

        cities.forEach(city => {
            const option = document.createElement("option");
            option.value = city;
            option.textContent = city;
            cityFilter.appendChild(option);
        });
    } catch (error) {
        console.error("Could not load cities:", error);
    }
}

searchInput.addEventListener("input", () => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(loadJobs, 300);
});

cityFilter.addEventListener("change", loadJobs);

async function initialize() {
    await loadCities();
    await loadJobs();
}

initialize();
