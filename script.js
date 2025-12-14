const words = ["the", "and", "to", "you", "said", "go", "look", "come", "here", "where"];
const wordBox = document.getElementById("word-box");
const nextBtn = document.getElementById("next-btn");
const speakBtn = document.getElementById("speak-btn");
const scoreValue = document.getElementById("score-value");
const progressValue = document.getElementById("progress-value");

let score = 0;
let seenWords = new Set();
let currentWord = '';

function updateProgress() {
    progressValue.textContent = `${seenWords.size}/${words.length}`;
}

function updateScore(points) {
    score += points;
    scoreValue.textContent = score;
}

function showWord() {
    // Remove animation class if it exists
    wordBox.classList.remove('word-animation');
    
    // Filter out words that have been seen if there are still unseen words
    let availableWords = words;
    if (seenWords.size < words.length) {
        availableWords = words.filter(word => !seenWords.has(word));
    }
    
    const randomIndex = Math.floor(Math.random() * availableWords.length);
    currentWord = availableWords[randomIndex];
    
    // Add word to seen words
    seenWords.add(currentWord);
    
    // Update display
    wordBox.textContent = currentWord;
    wordBox.classList.add('word-animation');
    
    // Update progress
    updateProgress();
    
    // Automatically speak the word
    speakWord();
}

function speakWord() {
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(currentWord);
        utterance.rate = 0.8; // Slightly slower rate
        speechSynthesis.speak(utterance);
    }
}

// Event Listeners
nextBtn.addEventListener("click", () => {
    updateScore(1);
    showWord();
});

speakBtn.addEventListener("click", speakWord);

// Initialize game
showWord();
