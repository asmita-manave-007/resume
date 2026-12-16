
const cat = document.getElementById("catPet");
const message = document.getElementById("catMessage");

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

let currentX = 0;
let currentY = 0;

let targetX = 0;
let targetY = 0;

let isHappy = false;

// Follow cursor gently

document.addEventListener("mousemove", (event) => {

    mouseX = event.clientX;
    mouseY = event.clientY;

    const rect = cat.getBoundingClientRect();

    const catX = rect.left + rect.width / 2;
    const catY = rect.top + rect.height / 2;

    const dx = mouseX - catX;
    const dy = mouseY - catY;

    const distance = Math.sqrt(dx * dx + dy * dy);

    // Move towards cursor when nearby

    if (distance < 350) {

        targetX = (dx / distance) * 35;
        targetY = (dy / distance) * 25;

    } else {

        targetX = 0;
        targetY = 0;

    }

    // Change expression message

    if (distance < 130 && !isHappy) {
        message.textContent = "Hehe! ฅ^•ﻌ•^ฅ";
    }

});

// Smooth animation

function animateCat() {

    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;

    const tilt = currentX * 0.15;

    cat.style.setProperty("--move-x", currentX + "px");
    cat.style.setProperty("--move-y", currentY + "px");
    cat.style.setProperty("--tilt", tilt + "deg");

    requestAnimationFrame(animateCat);
}

animateCat();

// Hover reaction

cat.addEventListener("mouseenter", () => {

    isHappy = true;

    cat.classList.add("happy");
    cat.classList.add("show-message");

    message.textContent = "Yayyy! ♡";

});

cat.addEventListener("mouseleave", () => {

    isHappy = false;

    cat.classList.remove("happy");

    message.textContent = "Come back!";

    setTimeout(() => {
        cat.classList.remove("show-message");
    }, 1500);

});

// Click reaction

cat.addEventListener("click", () => {

    message.textContent = "I love you! ♡";

    cat.classList.add("show-message");

    setTimeout(() => {
        message.textContent = "Hehe! ฅ^•ﻌ•^ฅ";
    }, 1800);

});
