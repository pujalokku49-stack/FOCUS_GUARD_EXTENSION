document.getElementById("continue").onclick = () => {
    window.close(); 

let selectedSites = [];

document.querySelectorAll(".site:checked").forEach(site => {
selectedSites.push(site.value);
});

chrome.storage.sync.set({blockedSites:selectedSites}, () => {
alert("Settings Saved!");
});

};