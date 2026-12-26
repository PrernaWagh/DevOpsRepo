// Start and stop servers

function toggleServer(button) {

    let server = button.parentElement;
    let status = server.querySelector(".status");

    if (status.classList.contains("online")) {

        status.className = "status offline";
        status.innerText = "Stopped";

        button.innerText = "Start Server";

        addActivity(server.querySelector("h3").innerText +
                    " stopped");

    } else {

        status.className = "status online";
        status.innerText = "Running";

        button.innerText = "Stop Server";

        addActivity(server.querySelector("h3").innerText +
                    " started");
    }

    updateRunningCount();
}


// Update running servers count

function updateRunningCount() {

    let runningServers =
        document.querySelectorAll(".status.online").length;

    document.getElementById("running").innerText =
        runningServers;
}


// Generate CPU and memory usage

function updateMetrics() {

    let cpu = Math.floor(Math.random() * 60) + 20;
    let memory = Math.floor(Math.random() * 50) + 30;

    document.getElementById("cpu").innerText = cpu + "%";

    document.getElementById("memory").innerText =
        memory + "%";
}


// Dark mode

document.getElementById("themeBtn")
.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    this.innerText =
        document.body.classList.contains("dark")
        ? "☀ Light Mode"
        : "🌙 Dark Mode";
});


// Add deployment

function addDeployment() {

    let table = document.getElementById("deploymentTable");

    let row = table.insertRow(0);

    row.innerHTML = `
        <td>New Application</td>
        <td>v3.0</td>
        <td class="success">Successful</td>
        <td>${new Date().toLocaleDateString()}</td>
    `;

    addActivity("New application deployed successfully");
}


// Activity updates

function addActivity(message) {

    let list = document.getElementById("activityList");

    let item = document.createElement("li");

    item.innerText = message;

    list.prepend(item);

    // Keep activity history limited
    while (list.children.length > 8) {
        list.lastElementChild.remove();
    }
}


// Automatically update metrics every 3 seconds

setInterval(updateMetrics, 3000);
