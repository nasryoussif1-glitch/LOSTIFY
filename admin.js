const ADMIN_PASSWORD = "LOSTIFY2026";

function login() {

    const password = document.getElementById("adminPassword").value;

    if (password === ADMIN_PASSWORD) {

        sessionStorage.setItem("lostify_admin", "true");

        showDashboard();

    } else {

        document.getElementById("error").textContent =
            "Incorrect Password!";

    }

}

function showDashboard() {

    document.getElementById("loginBox").style.display = "none";

    document.getElementById("dashboard").style.display = "block";

    loadDashboard();

}

function logout() {

    sessionStorage.removeItem("lostify_admin");

    location.reload();

}

function loadDashboard() {

    const items = JSON.parse(
        localStorage.getItem("lostify_items")
    ) || [];

    document.getElementById("totalReports").textContent = items.length;

    document.getElementById("lostReports").textContent =
        items.filter(i => i.type === "Lost").length;

    document.getElementById("foundReports").textContent =
        items.filter(i => i.type === "Found").length;

    const users = {};

    items.forEach(item => {

        const key = item.phone;

        if (!users[key]) {
            users[key] = {
                name: item.user,
                phone: item.phone,
                count: 0
            };
        }

        users[key].count++;

    });

    document.getElementById("totalUsers").textContent =
        Object.keys(users).length;

    const reportsTable = document.getElementById("reportsTable");

    reportsTable.innerHTML = "";

    items.forEach(item => {

        const row = document.createElement("tr");

        [
            item.name,
            item.type,
            item.user,
            item.phone,
            item.location,
            item.date
        ].forEach(value => {

            const td = document.createElement("td");
            td.textContent = value;
            row.appendChild(td);

        });

        const action = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.onclick = () => deleteItem(item.id);

        action.appendChild(deleteButton);

        row.appendChild(action);

        reportsTable.appendChild(row);

    });

    const usersTable = document.getElementById("usersTable");

    usersTable.innerHTML = "";

    Object.values(users).forEach(user => {

        const row = document.createElement("tr");

        [user.name, user.phone, user.count].forEach(value => {

            const td = document.createElement("td");

            td.textContent = value;

            row.appendChild(td);

        });

        usersTable.appendChild(row);

    });

}

function deleteItem(id) {

    if (!confirm("Are you sure you want to delete this report?")) {
        return;
    }

    let items = JSON.parse(
        localStorage.getItem("lostify_items")
    ) || [];

    items = items.filter(item => item.id !== id);

    localStorage.setItem("lostify_items", JSON.stringify(items));

    loadDashboard();

}

if (sessionStorage.getItem("lostify_admin") === "true") {
    showDashboard();
}