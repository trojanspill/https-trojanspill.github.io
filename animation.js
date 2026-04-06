const FRAME_DURATION = 2000; // 1 frame per 2 seconds
const OCTOPUS_FRAMES = ['octo1.png', 'octo2.png', 'octo3.png'];
const BUBBLES_FRAMES = ['bubbles1.png', 'bubbles2.png', 'bubbles3.png'];
const BUBBLES_OPACITY = [1, 0.7, 0.4];

let currentFrame = 0;
let animationId = null;

function initAnimations() {
    animateFrames();
    
    const bigboiBubble = document.querySelector('.bigboi-bubble');
    const shareIcon = document.querySelector('.share-icon');
    
    if (bigboiBubble) bigboiBubble.addEventListener('click', shareContent);
    if (shareIcon) shareIcon.addEventListener('click', shareContent);
}

function animateFrames() {
    const octopusImg = document.querySelector('.octopus-frame');
    const bubblesImg = document.querySelector('.bubbles-frame');
    
    if (octopusImg) {
        octopusImg.src = OCTOPUS_FRAMES[currentFrame];
    }
    
    if (bubblesImg) {
        bubblesImg.src = BUBBLES_FRAMES[currentFrame];
        bubblesImg.style.opacity = BUBBLES_OPACITY[currentFrame];
    }
    
    currentFrame = (currentFrame + 1) % OCTOPUS_FRAMES.length;
    animationId = setTimeout(animateFrames, FRAME_DURATION);
}

function shareContent() {
    if (navigator.share) {
        navigator.share({
            title: 'Ocean Survey',
            text: 'Help us by taking this ocean survey!',
            url: window.location.href
        }).catch(err => console.log('Share failed:', err));
    } else {
        navigator.clipboard.writeText(window.location.href).then(() => {
            alert('Survey link copied!');
        }).catch(() => {
            alert('Please share manually!');
        });
    }
}

window.addEventListener('load', initAnimations);
window.addEventListener('beforeunload', () => {
    if (animationId) clearTimeout(animationId);
});