"use strict";
// Robert Rangel - Lab 12
const studentName = "Robert";
let labsCompleted = 11;
let isEnrolled = false;
labsCompleted = labsCompleted + 1;
console.log(`${studentName} has completed ${labsCompleted} labs.`);
function getStoredTheme() {
    return localStorage.getItem("theme") === "dark" ? "dark" : "light";
}
let storageAvailable = false;
try {
    storageAvailable = typeof localStorage !== "undefined";
    if (storageAvailable && getStoredTheme() === "dark") {
        document.body.classList.add("dark");
    }
}
catch (error) {
    storageAvailable = false;
    console.warn("Storage is unavailable.");
}
const likeBtn = document.querySelector("#like-btn");
const likeCount = document.querySelector("#like-count");
const likeMessage = document.querySelector("#like-message");
const LikeCounter = {
    likes: storageAvailable ? Number(localStorage.getItem("likes")) || 0 : 0,
    increment() {
        this.likes = this.likes + 1;
        if (storageAvailable) {
            localStorage.setItem("likes", this.likes.toString());
        }
        this.render();
    },
    render() {
        updateLikeDisplay(this.likes);
    }
};
function incrementLikes() {
    LikeCounter.increment();
}
function formatLikes(value) {
    if (typeof value === "string") {
        return `${parseInt(value, 10)} likes`;
    }
    return `${value} likes`;
}
console.log(formatLikes(7));
console.log(formatLikes("7"));
function updateLikeDisplay(count) {
    if (!likeCount || !likeMessage)
        return;
    likeCount.textContent = formatLikes(count);
    if (count >= 10) {
        likeMessage.textContent = "Wow, thanks for all the likes!";
    }
    else if (count >= 5) {
        likeMessage.textContent = "Glad you like it!";
    }
    else {
        likeMessage.textContent = "";
    }
}
if (likeBtn && likeCount && likeMessage) {
    likeBtn.addEventListener("click", incrementLikes);
    LikeCounter.render();
}
else {
    console.warn("like-btn or like display not found on this page");
}
const goals = ["HTML", "CSS", "JavaScript", "Git"];
const goalsList = document.querySelector("#goals-list");
if (goalsList) {
    goals.forEach(function (goal) {
        const item = document.createElement("li");
        item.textContent = goal;
        goalsList.appendChild(item);
    });
}
else {
    console.warn("goals-list not found on this page");
}
const themeBtn = document.querySelector("#theme-btn");
if (themeBtn) {
    themeBtn.addEventListener("click", function () {
        document.body.classList.toggle("dark");
        const isDark = document.body.classList.contains("dark");
        if (storageAvailable) {
            localStorage.setItem("theme", isDark ? "dark" : "light");
        }
    });
}
else {
    console.warn("theme-btn not found on this page");
}
function getGreetingAfterDelay() {
    return new Promise(function (resolve) {
        setTimeout(function () {
            resolve("Hello from the future!");
        }, 800);
    });
}
async function showGreeting() {
    const message = await getGreetingAfterDelay();
    console.log(message);
}
showGreeting();
const factBtn = document.querySelector("#fact-btn");
const factDisplay = document.querySelector("#fact-display");
async function loadFact() {
    if (!factDisplay)
        return;
    factDisplay.textContent = "Loading...";
    try {
        const response = await fetch("https://catfact.ninja/fact");
        if (!response.ok) {
            throw new Error("Server responded with an error");
        }
        const data = (await response.json());
        factDisplay.textContent = data.fact;
    }
    catch (error) {
        factDisplay.textContent = "Couldn't load a fact right now. Try again.";
        console.error(error);
    }
}
if (factBtn && factDisplay) {
    factBtn.addEventListener("click", loadFact);
}
else {
    console.warn("Fact button or display not found on this page");
}
const locationBtn = document.querySelector("#location-btn");
const locationDisplay = document.querySelector("#location-display");
if (locationBtn && locationDisplay) {
    locationBtn.addEventListener("click", function () {
        if (!("geolocation" in navigator)) {
            locationDisplay.textContent = "Geolocation isn't supported.";
            return;
        }
        navigator.geolocation.getCurrentPosition(function (position) {
            const here = {
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
                accuracy: position.coords.accuracy
            };
            locationDisplay.textContent = `You're near ${here.latitude.toFixed(2)}, ${here.longitude.toFixed(2)}`;
        }, function (error) {
            locationDisplay.textContent = "Location access was denied.";
            console.warn(error);
        });
    });
}
