const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
let noClickCount = 0;

function moveButton() {
    const maxX = window.innerWidth - noBtn.offsetWidth;
    const maxY = window.innerHeight - noBtn.offsetHeight;

    const x = Math.floor(Math.random() * Math.max(0, maxX));
    const y = Math.floor(Math.random() * Math.max(0, maxY));

    noBtn.style.position = 'fixed';
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
}

noBtn.addEventListener('click', () => {
    noClickCount++;
    moveButton();

    if (noClickCount >= 3) {
        let newScale = 1 + (noClickCount - 2) * 0.5; 
        yesBtn.style.transform = `scale(${newScale})`;
    }

    if (noClickCount >= 6) {
        noBtn.style.display = 'none';
    }
});

function showSuccess() {
    // This switches the screen to AHHH.jpg and shows the message
    document.body.innerHTML = `
        <div class="container">
            <img src="ahhh.jpg" alt="Celebrate" class="header-image">
            <div class="success-text">I knew you would say yes! ❤️</div>
        </div>
    `;
}