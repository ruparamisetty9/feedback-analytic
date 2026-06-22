const API = "http://localhost:5000";

const form = document.getElementById("feedbackForm");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const data = {
        name: document.getElementById("name").value,
        feedback: document.getElementById("feedback").value,
        sentiment: document.getElementById("sentiment").value
    };

    await fetch(`${API}/feedback`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    form.reset();

    loadFeedbacks();
    loadStats();
});

async function loadFeedbacks() {

    const response = await fetch(`${API}/feedback`);
    const data = await response.json();

    const list = document.getElementById("feedbacks");

    list.innerHTML = "";

    data.forEach(item => {

        const li = document.createElement("li");

        li.innerHTML =
            `<strong>${item.name}</strong>
             (${item.sentiment})<br>
             ${item.feedback}`;

        list.appendChild(li);
    });
}

async function loadStats() {

    const response = await fetch(`${API}/stats`);

    const stats = await response.json();

    document.getElementById("positive").innerText =
        stats.positive;

    document.getElementById("neutral").innerText =
        stats.neutral;

    document.getElementById("negative").innerText =
        stats.negative;
}

loadFeedbacks();
loadStats();