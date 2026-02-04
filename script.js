const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const celebration = document.getElementById('celebration');
const mainContainer = document.querySelector('.main-container');
const musicBtn = document.getElementById('musicBtn');
const bgMusic = document.getElementById('bgMusic');
const introOverlay = document.getElementById('intro-overlay');

let isMusicPlaying = false;

// Handle Intro Click
if (introOverlay) {
    introOverlay.addEventListener('click', () => {
        // Start Music
        bgMusic.play().then(() => {
            isMusicPlaying = true;
            musicBtn.textContent = '🎵';
        }).catch(e => {
            console.log("Audio play failed (user interaction needed likely handled): ", e);
        });

        // Hide Intro
        introOverlay.style.opacity = '0';
        introOverlay.style.visibility = 'hidden';

        // Show Main Content
        mainContainer.classList.remove('hidden');
        mainContainer.style.visibility = 'visible';
        mainContainer.style.opacity = '1';

        // Force reflow
        void mainContainer.offsetWidth;

        const card = document.querySelector('.card');
        card.classList.add('emerge');
    });
}

musicBtn.addEventListener('click', () => {
    if (isMusicPlaying) {
        bgMusic.pause();
        musicBtn.textContent = '🔇';
    } else {
        bgMusic.play();
        musicBtn.textContent = '🎵';
    }
    isMusicPlaying = !isMusicPlaying;
});

// Sound effects (optional, currently using placeholder URLs or none)
// const clickSound = new Audio('click.mp3'); 

yesBtn.addEventListener('click', () => {
    // Show celebration screen
    celebration.classList.remove('hidden');
    mainContainer.style.display = 'none'; // Hide the question card

    // Trigger confetti
    launchConfetti();
});

// Make the "No" button run away
noBtn.addEventListener('mouseover', moveButton);
noBtn.addEventListener('touchstart', moveButton); // For mobile

function moveButton() {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth - 50);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight - 50);

    noBtn.style.position = 'fixed';
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;

    // Optional: Make the Yes button grow slightly each time No is avoided
    // growYesButton();
}

function growYesButton() {
    let currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
    yesBtn.style.fontSize = `${currentSize + 2}px`;
    yesBtn.style.padding = `${parseFloat(window.getComputedStyle(yesBtn).paddingTop) + 2}px ${parseFloat(window.getComputedStyle(yesBtn).paddingRight) + 5}px`;
}

function launchConfetti() {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 200 };

    function random(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function () {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        // since particles fall down, start a bit higher than random
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: random(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: random(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
}
