const canvas = document.getElementById('animation-canvas');
const context = canvas.getContext('2d');

const frameCount = 241;

// Helper to pad the frame index with leading zeros
const currentFrame = index => (
  `frames/frame_${index.toString().padStart(6, '0')}.jpg`
);

const images = [];

// Preload all images for smooth playback
const preloadImages = () => {
  for (let i = 0; i < frameCount; i++) {
    images[i] = new Image();
    images[i].src = currentFrame(i);
  }
};

// Draw image covering the canvas like background-size: cover
const drawImage = (img) => {
    if (!img) return;
    
    const canvasRatio = canvas.width / canvas.height;
    const imgRatio = img.width / img.height;
    
    let drawWidth = canvas.width;
    let drawHeight = canvas.height;
    let offsetX = 0;
    let offsetY = 0;
    
    if (canvasRatio > imgRatio) {
        drawHeight = canvas.width / imgRatio;
        offsetY = (canvas.height - drawHeight) / 2;
    } else {
        drawWidth = canvas.height * imgRatio;
        offsetX = (canvas.width - drawWidth) / 2;
    }
    
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
};

// Handle window resize
const resizeCanvas = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    // Redraw the current frame at the new size
    updateImage(getCurrentFrameIndex());
};

// Calculate which frame we should be on based on scroll position
const getCurrentFrameIndex = () => {
    const scrollTop = window.scrollY;
    // Maximum scrollable distance
    const maxScrollTop = document.documentElement.scrollHeight - window.innerHeight;
    const scrollFraction = scrollTop / maxScrollTop;
    
    // Calculate frame index and ensure it doesn't exceed frameCount - 1
    const frameIndex = Math.min(
        frameCount - 1,
        Math.floor(scrollFraction * frameCount)
    );
    
    return Math.max(0, frameIndex); // Ensure we don't return negative
};

// Update the canvas with the image for the current index
const updateImage = index => {
    const img = images[index];
    if (img) {
        if (img.complete) {
            drawImage(img);
        } else {
            // In case the image hasn't finished loading yet
            img.onload = () => drawImage(img);
        }
    }
};

// Listen to scroll events to update frames
window.addEventListener('scroll', () => {
    requestAnimationFrame(() => {
        updateImage(getCurrentFrameIndex());
    });
});

window.addEventListener('resize', resizeCanvas);

// Initialize everything
preloadImages();
resizeCanvas();

// Draw the first frame once it's loaded
if (images[0].complete) {
    updateImage(0);
} else {
    images[0].onload = () => updateImage(0);
}
