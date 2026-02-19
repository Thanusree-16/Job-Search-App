const container = document.getElementById("jobsContainer");

async function searchJobs() {
    const keyword = document.getElementById("keyword").value.toLowerCase();
    const category = document.getElementById("category").value;

    container.innerHTML = "Loading...";

    try {
        const response = await fetch("https://remotive.com/api/remote-jobs");
        const data = await response.json();

        let jobs = data.jobs;

        // Keyword filter
        if (keyword) {
            jobs = jobs.filter(job =>
                job.title.toLowerCase().includes(keyword)
            );
        }

        // Category filter
        if (category) {
            jobs = jobs.filter(job =>
                job.category_slug === category
            );
        }

        displayJobs(jobs);

    } catch (error) {
        container.innerHTML = "Error fetching jobs.";
    }
}

function displayJobs(jobs) {
    container.innerHTML = "";

    if (jobs.length === 0) {
        container.innerHTML = "No jobs found.";
        return;
    }

    jobs.slice(0, 20).forEach(job => {
        const card = document.createElement("div");
        card.classList.add("job-card");

        card.innerHTML = `
            <h3>${job.title}</h3>
            <p><strong>Company:</strong> ${job.company_name}</p>
            <p><strong>Category:</strong> ${job.category}</p>
            <a href="${job.url}" target="_blank">Apply Now</a>
        `;

        container.appendChild(card);
    });
}

