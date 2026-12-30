
const locations = [
    { id: "library", name: "Central Library", category: "Facility", department: "General", icon: "LIB", building: "Main Building", floor: "First Floor", room: "L101-L104", hours: "8:00 AM - 8:00 PM", description: "A quiet study space with books, journals, digital archives, and group discussion rooms." },
    { id: "cse-lab", name: "Computer Science Lab", category: "Department", department: "Computer Science", icon: "CS", building: "Technology Block", floor: "Second Floor", room: "CS-201", hours: "8:30 AM - 5:30 PM", description: "Modern computing laboratory for programming, networks, and practical sessions." },
    { id: "ai-lab", name: "AI & Data Science Lab", category: "Department", department: "AI & Data Science", icon: "AI", building: "Innovation Block", floor: "Third Floor", room: "AI-301", hours: "8:30 AM - 5:30 PM", description: "Specialized lab for artificial intelligence, machine learning, and data projects." },
    { id: "ece-lab", name: "Electronics Lab", category: "Department", department: "Electronics", icon: "EC", building: "Engineering Block", floor: "Second Floor", room: "EC-204", hours: "8:30 AM - 5:30 PM", description: "Circuit design, embedded systems, and electronics practical workspace." },
    { id: "mechanical-lab", name: "Mechanical Workshop", category: "Department", department: "Mechanical", icon: "ME", building: "Engineering Block", floor: "Ground Floor", room: "ME-012", hours: "8:30 AM - 5:00 PM", description: "Workshop for manufacturing, mechanics, CAD, and machine operations." },
    { id: "civil-lab", name: "Civil Engineering Studio", category: "Department", department: "Civil", icon: "CE", building: "Engineering Block", floor: "First Floor", room: "CE-112", hours: "8:30 AM - 5:30 PM", description: "Surveying instruments, structural models, and civil design resources." },
    { id: "physics-lab", name: "Physics Laboratory", category: "Department", department: "Science & Humanities", icon: "PH", building: "Science Block", floor: "Ground Floor", room: "PH-008", hours: "8:30 AM - 4:30 PM", description: "Experimental physics equipment for optics, mechanics, and electronics." },
    { id: "chemistry-lab", name: "Chemistry Laboratory", category: "Department", department: "Science & Humanities", icon: "CH", building: "Science Block", floor: "First Floor", room: "CH-108", hours: "8:30 AM - 4:30 PM", description: "General and advanced chemistry practical laboratory." },
    { id: "auditorium", name: "Main Auditorium", category: "Student life", department: "Events", icon: "AUD", building: "Activity Block", floor: "Ground Floor", room: "Hall A", hours: "Events as scheduled", description: "The campus venue for seminars, performances, meetings, and cultural events." },
    { id: "canteen", name: "College Canteen", category: "Student life", department: "Student Services", icon: "CAF", building: "Student Hub", floor: "Ground Floor", room: "Main Counter", hours: "7:30 AM - 6:30 PM", description: "Meals, snacks, beverages, and student seating in the central campus hub." },
    { id: "office", name: "Administrative Office", category: "Facility", department: "Administration", icon: "ADM", building: "Main Building", floor: "Ground Floor", room: "Reception", hours: "8:30 AM - 5:30 PM", description: "Admissions, certificates, records, and general administrative assistance." },
    { id: "sports", name: "Sports Complex", category: "Student life", department: "Sports", icon: "SP", building: "Athletics Block", floor: "Ground Floor", room: "Main Court", hours: "6:00 AM - 7:30 PM", description: "Indoor and outdoor courts, training areas, and equipment storage." },
    { id: "hostel", name: "Student Hostel", category: "Facility", department: "Student Services", icon: "HS", building: "Residential Block", floor: "Multiple floors", room: "Reception", hours: "Reception: 24 hours", description: "Residential accommodation, visitor reception, and student support facilities." },
    { id: "medical", name: "Health Centre", category: "Facility", department: "Student Services", icon: "MED", building: "Wellness Block", floor: "Ground Floor", room: "HC-001", hours: "8:00 AM - 6:00 PM", description: "Basic medical consultation, first aid, and emergency support." },
    { id: "transport", name: "Transport Office", category: "Facility", department: "Administration", icon: "BUS", building: "East Gate", floor: "Ground Floor", room: "TO-001", hours: "7:00 AM - 7:00 PM", description: "Campus bus routes, passes, schedules, and transport enquiries." },
    { id: "cse-dept", name: "CSE Department Office", category: "Department", department: "Computer Science", icon: "CSE", building: "Technology Block", floor: "Second Floor", room: "CS-210", hours: "8:30 AM - 5:30 PM", description: "Faculty rooms, department office, and Computer Science classrooms." },
    { id: "ece-dept", name: "ECE Department Office", category: "Department", department: "Electronics", icon: "ECE", building: "Engineering Block", floor: "Second Floor", room: "EC-210", hours: "8:30 AM - 5:30 PM", description: "Faculty rooms and Electronics and Communication Engineering facilities." },
    { id: "mba-dept", name: "Management Department", category: "Department", department: "Management", icon: "MBA", building: "Management Block", floor: "First Floor", room: "MBA-105", hours: "8:30 AM - 5:30 PM", description: "Management classrooms, faculty rooms, and student project spaces." },
    { id: "placement", name: "Placement & Training Cell", category: "Academic", department: "Career Services", icon: "PLC", building: "Main Building", floor: "Second Floor", room: "P-203", hours: "9:00 AM - 5:00 PM", description: "Internship support, interviews, career counselling, and placement drives." },
    { id: "innovation", name: "Innovation & Incubation Hub", category: "Academic", department: "Career Services", icon: "IIC", building: "Innovation Block", floor: "Ground Floor", room: "IIC-001", hours: "9:00 AM - 6:00 PM", description: "Student startups, project mentoring, prototyping, and innovation activities." },
    { id: "seminar", name: "Seminar Hall", category: "Academic", department: "General", icon: "SEM", building: "Academic Block", floor: "First Floor", room: "SH-101", hours: "As scheduled", description: "Presentations, guest lectures, workshops, and academic discussions." },
    { id: "exam", name: "Examination Centre", category: "Academic", department: "Administration", icon: "EXM", building: "Main Building", floor: "Second Floor", room: "E-201", hours: "9:00 AM - 5:00 PM", description: "Exam enquiries, hall ticket support, and academic assessment administration." },
    { id: "stationery", name: "Stationery Store", category: "Student life", department: "Student Services", icon: "SHOP", building: "Student Hub", floor: "Ground Floor", room: "Kiosk 2", hours: "8:00 AM - 6:00 PM", description: "Notebooks, lab records, supplies, and basic printing essentials." },
    { id: "parking", name: "Visitor Parking", category: "Facility", department: "Administration", icon: "PARK", building: "West Gate", floor: "Ground Level", room: "Block P", hours: "Open 24 hours", description: "Visitor vehicle parking near the west entrance with accessible entry lanes." }
];

const departments = [
    ["Computer Science", "CSE", "Technology Block"], ["AI & Data Science", "AI", "Innovation Block"],
    ["Electronics", "ECE", "Engineering Block"], ["Mechanical", "ME", "Engineering Block"],
    ["Civil", "CE", "Engineering Block"], ["Management", "MBA", "Management Block"],
    ["Science & Humanities", "SH", "Science Block"], ["Career Services", "CS", "Main Building"]
];

let activeCategory = "All";
let savedOnly = false;
let savedLocations = JSON.parse(localStorage.getItem("universeSaved") || "[]");

const grid = document.getElementById("locationGrid");
const detailPanel = document.getElementById("detailPanel");

function isSaved(id) { return savedLocations.includes(id); }

function renderLocations() {
    const query = document.getElementById("searchInput").value.trim().toLowerCase();
    const filtered = locations.filter(location => {
        const matchesCategory = activeCategory === "All" || location.category === activeCategory;
        const matchesSaved = !savedOnly || isSaved(location.id);
        const haystack = `${location.name} ${location.department} ${location.building} ${location.description}`.toLowerCase();
        return matchesCategory && matchesSaved && (!query || haystack.includes(query));
    });

    grid.innerHTML = filtered.map(location => `
        <article class="location-card" data-id="${location.id}" tabindex="0">
            <button class="save-button ${isSaved(location.id) ? "saved" : ""}" type="button" data-save="${location.id}" aria-label="Save location">♥</button>
            <div class="location-icon">${location.icon}</div>
            <p class="card-category">${location.category}</p>
            <h3>${location.name}</h3>
            <p class="card-meta">${location.building} · ${location.floor}</p>
            <button class="card-action" type="button" data-view="${location.id}">View location <span>→</span></button>
        </article>
    `).join("");

    document.getElementById("emptyState").hidden = filtered.length !== 0;
    document.getElementById("placeCount").textContent = locations.length;
    document.getElementById("savedCount").textContent = savedLocations.length;
}

function renderDepartments() {
    document.getElementById("departmentGrid").innerHTML = departments.map(([name, code, block]) => `
        <button class="department-card" type="button" data-department="${name}">
            <span class="department-code">${code}</span>
            <span><strong>${name}</strong><small>${block}</small></span>
            <span class="department-arrow">→</span>
        </button>
    `).join("");
}

function showLocation(id) {
    const location = locations.find(item => item.id === id);
    if (!location) return;

    document.getElementById("locationDetails").innerHTML = `
        <div class="detail-icon">${location.icon}</div>
        <p class="card-category">${location.category} · ${location.department}</p>
        <h2>${location.name}</h2>
        <p class="detail-description">${location.description}</p>
        <dl class="detail-list">
            <div><dt>Building</dt><dd>${location.building}</dd></div>
            <div><dt>Floor</dt><dd>${location.floor}</dd></div>
            <div><dt>Room</dt><dd>${location.room}</dd></div>
            <div><dt>Hours</dt><dd>${location.hours}</dd></div>
        </dl>
        <button class="direction-button" type="button" id="copyLocation" data-location="${location.building}, ${location.floor}, ${location.room}">Copy location</button>
    `;

    detailPanel.classList.add("open");
    detailPanel.setAttribute("aria-hidden", "false");
    document.getElementById("panelBackdrop").classList.add("visible");
}

function closePanel() {
    detailPanel.classList.remove("open");
    detailPanel.setAttribute("aria-hidden", "true");
    document.getElementById("panelBackdrop").classList.remove("visible");
}

function toggleSaved(id) {
    savedLocations = isSaved(id) ? savedLocations.filter(savedId => savedId !== id) : [...savedLocations, id];
    localStorage.setItem("universeSaved", JSON.stringify(savedLocations));
    renderLocations();
}

function runSearch() {
    savedOnly = false;
    document.getElementById("favoritesFilter").classList.remove("active");
    activeCategory = "All";
    document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active", chip.dataset.category === "All"));
    renderLocations();
    document.getElementById("explore").scrollIntoView({ behavior: "smooth" });
}

document.getElementById("categoryFilters").addEventListener("click", event => {
    const chip = event.target.closest(".filter-chip");
    if (!chip) return;
    activeCategory = chip.dataset.category;
    document.querySelectorAll(".filter-chip").forEach(item => item.classList.toggle("active", item === chip));
    renderLocations();
});

grid.addEventListener("click", event => {
    const saveButton = event.target.closest("[data-save]");
    if (saveButton) { toggleSaved(saveButton.dataset.save); return; }
    const viewButton = event.target.closest("[data-view]");
    if (viewButton) showLocation(viewButton.dataset.view);
});

document.getElementById("departmentGrid").addEventListener("click", event => {
    const departmentCard = event.target.closest("[data-department]");
    if (!departmentCard) return;
    document.getElementById("searchInput").value = departmentCard.dataset.department;
    runSearch();
});

document.getElementById("searchButton").addEventListener("click", runSearch);
document.getElementById("searchInput").addEventListener("input", runSearch);
document.getElementById("searchInput").addEventListener("keydown", event => { if (event.key === "Enter") runSearch(); });

document.getElementById("favoritesFilter").addEventListener("click", event => {
    savedOnly = !savedOnly;
    event.currentTarget.classList.toggle("active", savedOnly);
    renderLocations();
});

document.getElementById("panelClose").addEventListener("click", closePanel);
document.getElementById("panelBackdrop").addEventListener("click", closePanel);
document.getElementById("locationDetails").addEventListener("click", async event => {
    if (!event.target.closest("#copyLocation")) return;
    const button = event.target.closest("#copyLocation");
    await navigator.clipboard.writeText(button.dataset.location);
    button.textContent = "Location copied";
});

document.getElementById("showHelpdesk").addEventListener("click", () => showLocation("office"));

document.getElementById("themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    localStorage.setItem("universeTheme", document.body.classList.contains("dark-theme") ? "dark" : "light");
});

if (localStorage.getItem("universeTheme") === "dark") document.body.classList.add("dark-theme");

const mapPositions = {
    office: [12, 82], library: [28, 28], "physics-lab": [42, 70],
    "cse-lab": [68, 28], "ece-lab": [82, 58], canteen: [68, 82]
};
let routeMode = "fastest";
let openNowOnly = false;

function populateRouteControls() {
    const options = locations.map(location =>
        `<option value="${location.id}">${location.name} - ${location.building}</option>`
    ).join("");

    document.getElementById("startLocation").innerHTML = options;
    document.getElementById("endLocation").innerHTML = options;
    document.getElementById("startLocation").value = "office";
    document.getElementById("endLocation").value = "cse-lab";
}

function locationForBuilding(location) {
    const exact = mapPositions[location.id];
    if (exact) return exact;

    if (location.building.includes("Science")) return mapPositions["physics-lab"];
    if (location.building.includes("Technology") || location.department === "Computer Science") return mapPositions["cse-lab"];
    if (location.building.includes("Engineering") || location.department === "Electronics") return mapPositions["ece-lab"];
    if (location.building.includes("Student") || location.category === "Student life") return mapPositions.canteen;
    if (location.building.includes("Main") || location.building.includes("Activity")) return mapPositions.library;
    return mapPositions.office;
}

function planRoute() {
    const start = locations.find(location => location.id === document.getElementById("startLocation").value);
    const end = locations.find(location => location.id === document.getElementById("endLocation").value);
    if (!start || !end) return;

    const startPosition = locationForBuilding(start);
    const endPosition = locationForBuilding(end);
    const distance = Math.round(Math.hypot(endPosition[0] - startPosition[0], endPosition[1] - startPosition[1]) * 1.8);
    const midpoint = [Math.round((startPosition[0] + endPosition[0]) / 2), startPosition[1]];
    const points = `${startPosition.join(",")} ${midpoint.join(",")} ${endPosition.join(",")}`;

    document.querySelector("#routeLine polyline").setAttribute("points", points);
    document.querySelectorAll(".map-node").forEach(node => node.classList.remove("route-start", "route-end"));

    const startNode = Object.entries(mapPositions).find(([, position]) => position === startPosition);
    const endNode = Object.entries(mapPositions).find(([, position]) => position === endPosition);
    if (startNode) document.querySelector(`[data-location="${startNode[0]}"]`)?.classList.add("route-start");
    if (endNode) document.querySelector(`[data-location="${endNode[0]}"]`)?.classList.add("route-end");

    const minutes = Math.max(2, Math.round(distance / 55));
    const routeKind = routeMode === "accessible" ? "step-free accessible route" : "fastest walking route";
    document.getElementById("routeResult").textContent = `${routeKind}: ${start.name} to ${end.name}, about ${minutes} min (${distance} campus units).`;
}

function isLocationOpen(location) {
    if (location.hours.startsWith("Open 24") || location.hours.startsWith("Reception: 24")) return true;
    if (!location.hours.includes("AM") || !location.hours.includes("PM")) return false;

    const match = location.hours.match(/(\d{1,2}:\d{2})\s*(AM|PM)\s*-\s*(\d{1,2}:\d{2})\s*(PM|AM)/);
    if (!match) return false;

    function minutes(time, period) {
        let [hour, minute] = time.split(":").map(Number);
        if (period === "PM" && hour !== 12) hour += 12;
        if (period === "AM" && hour === 12) hour = 0;
        return hour * 60 + minute;
    }

    const now = new Date();
    const current = now.getHours() * 60 + now.getMinutes();
    return current >= minutes(match[1], match[2]) && current <= minutes(match[3], match[4]);
}

function renderCampusPulse() {
    const candidates = openNowOnly ? locations.filter(isLocationOpen) : locations;
    const pulse = candidates.slice().sort((a, b) => Number(isSaved(b.id)) - Number(isSaved(a.id)));

    document.getElementById("pulseGrid").innerHTML = pulse.slice(0, 6).map(location => `
        <button class="pulse-card" type="button" data-pulse="${location.id}">
            <span class="pulse-time">${isLocationOpen(location) ? "Open now" : "Scheduled"}</span>
            <strong>${location.name}</strong>
            <small>${location.building} · ${location.hours}</small>
        </button>
    `).join("");
}

populateRouteControls();
renderCampusPulse();

document.getElementById("planRoute").addEventListener("click", planRoute);
document.getElementById("routeMode").addEventListener("click", event => {
    const button = event.target.closest(".mode-button");
    if (!button) return;
    routeMode = button.dataset.mode;
    document.querySelectorAll(".mode-button").forEach(item => item.classList.toggle("active", item === button));
    if (document.getElementById("routeResult").textContent) planRoute();
});

document.querySelectorAll(".map-node").forEach(node => {
    node.addEventListener("click", () => {
        document.getElementById("endLocation").value = node.dataset.location;
        planRoute();
    });
});

document.getElementById("openNowFilter").addEventListener("click", event => {
    openNowOnly = !openNowOnly;
    event.currentTarget.classList.toggle("active", openNowOnly);
    renderCampusPulse();
});

document.getElementById("pulseGrid").addEventListener("click", event => {
    const card = event.target.closest("[data-pulse]");
    if (card) showLocation(card.dataset.pulse);
});

document.addEventListener("keydown", event => {
    if (event.key === "/" && document.activeElement.tagName !== "INPUT") {
        event.preventDefault();
        document.getElementById("searchInput").focus();
    }
    if (event.key === "Escape") closePanel();
});
