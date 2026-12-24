let items = JSON.parse(localStorage.getItem("lostify_items")) || [];

let currentFilter = "all";

const grid = document.getElementById("itemsGrid");

function saveItems() {
    localStorage.setItem("lostify_items", JSON.stringify(items));
}

function openModal() {
    document.getElementById("reportModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("reportModal").style.display = "none";
}

function updateStats() {
    document.getElementById("totalItems").textContent = items.length;

    document.getElementById("lostCount").textContent =
        items.filter(i => i.type === "Lost").length;

    document.getElementById("foundCount").textContent =
        items.filter(i => i.type === "Found").length;
}

document.getElementById("reportForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const file = document.getElementById("itemImage").files[0];

    if (file && file.size > 2 * 1024 * 1024) {
        alert("Image must be smaller than 2MB");
        return;
    }

    function createItem(image) {

        const item = {
            id: Date.now(),
            name: document.getElementById("itemName").value,
            type: document.getElementById("itemType").value,
            category: document.getElementById("itemCategory").value,
            location: document.getElementById("itemLocation").value,
            description: document.getElementById("itemDescription").value,
            user: document.getElementById("userName").value,
            phone: document.getElementById("userPhone").value,
            image: image,
            date: new Date().toLocaleDateString()
        };

        items.unshift(item);

        saveItems();
        renderItems();
        updateStats();

        closeModal();

        document.getElementById("reportForm").reset();

        alert("Your report has been published successfully!");
    }

    if (file) {
        const reader = new FileReader();

        reader.onload = function() {
            createItem(reader.result);
        };

        reader.readAsDataURL(file);

    } else {
        createItem("");
    }

});

function renderItems(data = items) {

    grid.innerHTML = "";

    document.getElementById("emptyMessage").style.display =
        data.length ? "none" : "block";

    data.forEach(item => {

        const card = document.createElement("div");

        card.className = "item-card";

        const image = document.createElement("img");
        image.src = item.image || "https://placehold.co/600x400/171a30/ffffff?text=LOSTIFY";
        image.alt = item.name;

        const info = document.createElement("div");
        info.className = "item-info";

        const status = document.createElement("span");
        status.className = "status " + (item.type === "Found" ? "found" : "");
        status.textContent = item.type;

        const title = document.createElement("h3");
        title.textContent = item.name;

        const category = document.createElement("p");
        category.textContent = "Category: " + item.category;

        const location = document.createElement("p");
        location.textContent = "📍 " + item.location;

        const description = document.createElement("p");
        description.textContent = item.description;

        const contact = document.createElement("a");
        contact.className = "contact-btn";
        contact.href = "https://wa.me/" + item.phone.replace(/\D/g, "");
        contact.target = "_blank";
        contact.rel = "noopener noreferrer";
        contact.textContent = "Contact Owner";

        info.append(status, title, category, location, description, contact);

        card.append(image, info);

        grid.appendChild(card);

    });

}

function filterItems(type, button) {

    currentFilter = type;

    document.querySelectorAll(".filter-buttons button")
        .forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");

    searchItems();

}

function searchItems() {

    const search = document.getElementById("searchInput").value.toLowerCase();

    const category = document.getElementById("categoryFilter").value;

    const filtered = items.filter(item => {

        const matchesSearch =
            item.name.toLowerCase().includes(search) ||
            item.location.toLowerCase().includes(search) ||
            item.description.toLowerCase().includes(search);

        const matchesCategory =
            category === "all" || item.category === category;

        const matchesType =
            currentFilter === "all" || item.type === currentFilter;

        return matchesSearch && matchesCategory && matchesType;

    });

    renderItems(filtered);
}

renderItems();
updateStats();