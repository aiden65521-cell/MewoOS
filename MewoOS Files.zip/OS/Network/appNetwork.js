// MewoOS App Network Engine

function initAppNetwork() {
    if (!localStorage.getItem("MewoAppsNetwork")) {
        localStorage.setItem("MewoAppsNetwork", JSON.stringify([]));
    }
}

function getNetworkApps() {
    return JSON.parse(localStorage.getItem("MewoAppsNetwork") || "[]");
}

function saveNetworkApps(apps) {
    localStorage.setItem("MewoAppsNetwork", JSON.stringify(apps));
}

function publishApp(appData) {
    let apps = getNetworkApps();
    apps.push(appData);
    saveNetworkApps(apps);
}
publishApp({
    name: "AppPost",
    icon: "Apps/AppPost/icon.png",
    category: "Developer Tools",
    version: "1.0",
    developer: "MewoOS For Devs",
    description: "Create and publish apps to the MewoOS Network.",
    entry: "Apps/AppPost/apppost.html"
});
