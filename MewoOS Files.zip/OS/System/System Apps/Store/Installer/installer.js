// Get the app the Store wants to install
let app = JSON.parse(localStorage.getItem("PendingInstall"));

// Install function
function installApp(app) {
    let installed = JSON.parse(localStorage.getItem("InstalledApps") || "[]");

    // Prevent duplicates
    if (!installed.some(a => a.name === app.name)) {
        installed.push(app);
        localStorage.setItem("InstalledApps", JSON.stringify(installed));
    }
}

// Run installer
if (app) {
    installApp(app);
    localStorage.removeItem("PendingInstall");

    // Update UI
    document.getElementById("status").textContent = "App Installed!";

    // Auto-return to Home Screen after 1 second
    setTimeout(() => {
        window.location.href = "../Home/home.html";
    }, 1000);
}
// installer.js

// Read the app the Store selected
let app = JSON.parse(localStorage.getItem("SelectedApp") || "null");

if (!app) {
    alert("No app selected for installation.");
} else {
    // Load installed apps list
    let installed = JSON.parse(localStorage.getItem("InstalledApps") || "[]");

    // Prevent duplicates
    let exists = installed.some(a => a.name === app.name);

    if (!exists) {
        installed.push(app);
        localStorage.setItem("InstalledApps", JSON.stringify(installed));
    }

    // Redirect to Home Screen
    window.location.href = "../Home/home.html";
}
