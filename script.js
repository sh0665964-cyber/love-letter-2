const audio = document.getElementById('bg-music');
const disc = document.getElementById('music-disc');
const musicBtn = document.getElementById('music-btn');

function openLetter() {
    document.getElementById('envelope').classList.add('hidden');
    document.getElementById('letter-content').classList.remove('hidden');
    
    // Autoplay try on initial click
    audio.play().then(() => {
        disc.classList.add('playing');
        musicBtn.innerHTML = "⏸️ Pause Song";
    }).catch(error => {
        console.log("Autoplay blocked by browser. User can play manually in the music tab.");
    });
}

function switchTab(tabId) {
    // Hide all tab content
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => content.classList.remove('active-content'));
    
    // Deactivate all tab buttons
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    
    // Show active items
    document.getElementById(`tab-${tabId}`).classList.add('active-content');
    event.currentTarget.classList.add('active');
}

function toggleMusic() {
    if (audio.paused) {
        audio.play();
        disc.classList.add('playing');
        musicBtn.innerHTML = "⏸️ Pause Song";
    } else {
        audio.pause();
        disc.classList.remove('playing');
        musicBtn.innerHTML = "▶️ Play Song";
    }
}