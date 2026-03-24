chrome.storage.sync.get("blockedSites", function(data){

let blocked = data.blockedSites || ["youtube.com","instagram.com","facebook.com"];

blocked.forEach(site => {

if(window.location.href.includes(site)){

// wait 2 seconds before showing warning
setTimeout(showWarning,2000);

}

});

});

function showWarning(){

// do not show again if already allowed in this tab
if(sessionStorage.getItem("focusGuardAllowed") === "true"){
return;
}

let messages = [
"Your future self will thank you.",
"Finish your work first.",
"Scrolling won't complete your assignments.",
"Focus now, relax later."
];

let randomMessage = messages[Math.floor(Math.random()*messages.length)];

// create overlay
let overlay = document.createElement("div");

overlay.style.position = "fixed";
overlay.style.top = "0";
overlay.style.left = "0";
overlay.style.width = "100%";
overlay.style.height = "100%";
overlay.style.background = "black";
overlay.style.color = "white";
overlay.style.display = "flex";
overlay.style.flexDirection = "column";
overlay.style.alignItems = "center";
overlay.style.justifyContent = "center";
overlay.style.zIndex = "999999";

// overlay content
overlay.innerHTML = `
<h1>⚠ Stop Scrolling!</h1>
<p>${randomMessage}</p>
<p>This tab will close in <span id="timer">60</span> seconds</p>
<button id="continue" style="
padding:10px 20px;
font-size:16px;
cursor:pointer;
">Continue</button>
`;

document.body.appendChild(overlay);

let time = 60;

let countdown = setInterval(function(){

time--;

let timerElement = document.getElementById("timer");

if(timerElement){
timerElement.textContent = time;
}

if(time <= 0){

clearInterval(countdown);

// redirect if time finishes
window.location.replace("https://www.google.com");

}

},1000);

// Continue button
document.getElementById("continue").onclick = function(){

sessionStorage.setItem("focusGuardAllowed","true");

overlay.remove();

};

}