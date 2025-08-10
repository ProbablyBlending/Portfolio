// DOM Elements
const navButtons = document.querySelectorAll('.nav-btn');
const environmentItems = document.querySelectorAll('.environments-section .environment-item');
const animationItems = document.querySelectorAll('.animation-item');
const imageModal = document.getElementById('imageModal');
const videoModal = document.getElementById('videoModal');
const modalImagePlaceholder = document.querySelector('.modal-image-placeholder');
const modalVideoPlaceholder = document.querySelector('.modal-video-placeholder');
const modalDescription = document.getElementById('modalDescription');
const videoTitle = document.getElementById('videoTitle');
const closeBtns = document.querySelectorAll('.close');
const hiddenVideo = document.getElementById('hiddenVideo');

// Video data for thumbnail generation
const videoData = [
    { filename: 'trilogy1.mp4', title: 'Epic Journey - Part I' },
    { filename: 'trilogy2.mp4', title: 'Epic Journey - Part II' },
    { filename: 'trilogy3.mp4', title: 'Epic Journey - Part III' },
    { filename: 'anim1.mp4', title: 'Character Animation Study' },
    { filename: 'anim2.mp4', title: 'Environmental Flythrough' },
    { filename: 'anim3.mp4', title: 'Particle Effects Demo' },
    { filename: 'anim4.mp4', title: 'Lighting Animation' },
    { filename: 'anim5.mp4', title: 'Camera Movement Study' },
    { filename: 'anim6.mp4', title: 'Material Showcase' }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initEnvironmentModals();
    initAnimationModals()
    console.log('Initializing 3D Artist Portfolio...');
    initNavigation();
    initEnvironmentModals();
    initAnimationModals();
    initModalClosing();
    generateAllVideoThumbnails();
    console.log('Portfolio initialization complete');
});

// Navigation functionality
function initNavigation() {
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-scroll');
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.getBoundingClientRect().top + window.pageYOffset - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Environment image modal functionality
function initEnvironmentModals() {
    console.log('Initializing environment modals...');
    console.log(`Found ${environmentItems.length} environment items`);
    
    environmentItems.forEach((item, index) => {
        console.log(`Setting up environment item ${index + 1}`);
        
        item.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            console.log('Environment item clicked!');
            
            const imageSrc = this.getAttribute('data-image');
            const description = this.getAttribute('data-description');
            
            console.log(`Image: ${imageSrc}, Description: ${description}`);
            
           // Update modal image
            if (modalImagePlaceholder) {
                // Remove existing images
                modalImagePlaceholder.innerHTML = '';
                const img = document.createElement('img');
                img.src = imageSrc;
                img.alt = 'Environment image';
                img.style.maxWidth = '100%';
                img.style.maxHeight = '60vh'; // Adjust as you wish
                img.style.display = 'block';
                img.style.margin = '0 auto';
                modalImagePlaceholder.appendChild(img);
            }

            // Update description below
            if (modalDescription) {
                modalDescription.textContent = description || 'Environment preview';
        }

            
            // Update the SVG text in the modal placeholder
            const modalSvgText = modalImagePlaceholder?.querySelector('text');
            if (modalSvgText) {
                modalSvgText.textContent = `Environment: ${imageSrc || 'Preview'}`;
            }
            
            console.log('Showing image modal...');
            showModal(imageModal);
        });
    });
}

// Animation video modal functionality
// Animation video modal functionality
function initAnimationModals() {
  const animationItems = document.querySelectorAll('.animation-item');
  const modal = document.getElementById('modal');
  const modalVideoPlaceholder = document.querySelector('.modal-video-placeholder');
  const modalImagePlaceholder = document.querySelector('.modal-image-placeholder');
  const modalDescription = document.querySelector('.modal-description');

  animationItems.forEach(item => {
    item.addEventListener('click', function () {
      const videoSrc = this.getAttribute('data-video');
      const description = this.getAttribute('data-description') || '';

      // Clear previous modal content
      modalVideoPlaceholder.innerHTML = '';
      modalImagePlaceholder.style.display = 'none';
      modalVideoPlaceholder.style.display = 'block';

      // Add the video element
      const video = document.createElement('video');
      video.src = videoSrc;
      video.controls = true;
      video.autoplay = true;
      video.style.maxWidth = '100%';
      video.style.maxHeight = '60vh';
      video.style.display = 'block';
      video.style.margin = '0 auto';

      modalVideoPlaceholder.appendChild(video);
      modalDescription.textContent = description;
      modal.classList.add('show');
    });
  }); // closes forEach
} // closes initAnimationModals


// Modal closing functionality
function initModalClosing() {
    // Close buttons
    closeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            hideAllModals();
        });
    });
    
    // Click outside modal to close
    [imageModal, videoModal].forEach(modal => {
        if (modal) {
            modal.addEventListener('click', function(e) {
                if (e.target === modal) {
                    hideAllModals();
                }
            });
        }
    });
    
    // Escape key to close
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            hideAllModals();
        }
    });
}

// Modal helper functions
function showModal(modal) {
    if (modal) {
        console.log('Showing modal...');
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    } else {
        console.error('Modal element not found!');
    }
}

function hideAllModals() {
    [imageModal, videoModal].forEach(modal => {
        if (modal) {
            modal.classList.add('hidden');
        }
    });
    
    document.body.style.overflow = 'auto';
}

// Enhanced thumbnail generation for ALL videos
async function generateAllVideoThumbnails() {
    console.log('Starting enhanced thumbnail generation for ALL videos...');
    
    const allAnimationItems = Array.from(animationItems);
    console.log(`Found ${allAnimationItems.length} animation items`);
    
    // First, set up all canvases with colorful gradients immediately
    allAnimationItems.forEach((item, index) => {
        const canvas = item.querySelector('.thumbnail-canvas');
        if (canvas) {
            setupInitialThumbnail(canvas, index);
        }
    });
    
    // Then try to generate real video thumbnails sequentially
    for (let i = 0; i < allAnimationItems.length; i++) {
        const item = allAnimationItems[i];
        const videoSrc = item.getAttribute('data-video');
        const canvas = item.querySelector('.thumbnail-canvas');
        
        if (canvas && videoSrc) {
            console.log(`Processing video ${i + 1}/${allAnimationItems.length}: ${videoSrc}`);
            
            try {
                await generateVideoThumbnail(videoSrc, canvas, i);
                console.log(`✓ Successfully processed ${videoSrc}`);
            } catch (error) {
                console.log(`✗ Failed to load ${videoSrc}, keeping placeholder:`, error.message);
                // Keep the colorful placeholder that was already set
            }
            
            // Small delay between attempts
            await new Promise(resolve => setTimeout(resolve, 200));
        }
    }
    
    console.log('Thumbnail generation process complete');
}

// Set up initial colorful thumbnail
function setupInitialThumbnail(canvas, index) {
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    
    canvas.width = rect.width || 400;
    canvas.height = rect.height || 225;
    
    // Create colorful gradient backgrounds
    const gradients = [
        ['#1FB8CD', '#FFC185'], // Teal to Orange
        ['#B4413C', '#ECEBD5'], // Red to Cream
        ['#5D878F', '#DB4545'], // Slate to Red
        ['#D2BA4C', '#964325'], // Yellow to Brown
        ['#944454', '#13343B'], // Maroon to Dark
        ['#1FB8CD', '#B4413C'], // Teal to Red
        ['#FFC185', '#5D878F'], // Orange to Slate
        ['#ECEBD5', '#D2BA4C'], // Cream to Yellow
        ['#DB4545', '#944454']  // Red to Maroon
    ];
    
    const gradientColors = gradients[index % gradients.length];
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, gradientColors[0]);
    gradient.addColorStop(1, gradientColors[1]);
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Add some visual interest with shapes
    ctx.globalAlpha = 0.3;
    const circleX = canvas.width * 0.3 + (index * 50) % (canvas.width * 0.4);
    const circleY = canvas.height * 0.3 + (index * 30) % (canvas.height * 0.4);
    const circleRadius = 30 + (index * 10) % 40;
    
    ctx.beginPath();
    ctx.arc(circleX, circleY, circleRadius, 0, 2 * Math.PI);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.fill();
    
    ctx.globalAlpha = 1.0;
    
    // Add text overlay
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.font = 'bold 14px var(--font-family-base)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    const videoName = videoData[index]?.title || `Animation ${index + 1}`;
    ctx.fillText(videoName, canvas.width / 2, canvas.height / 2);
}

// Generate thumbnail from video first frame
function generateVideoThumbnail(videoSrc, canvas, index) {
    return new Promise((resolve, reject) => {
        const video = document.createElement('video');
        video.crossOrigin = 'anonymous';
        video.muted = true;
        video.preload = 'metadata';
        
        const timeoutId = setTimeout(() => {
            cleanup();
            reject(new Error(`Timeout loading ${videoSrc}`));
        }, 5000);
        
        const cleanup = () => {
            video.removeEventListener('loadeddata', handleLoad);
            video.removeEventListener('error', handleError);
            video.removeEventListener('canplaythrough', handleLoad);
            video.src = '';
            video.load();
        };
        
        const handleLoad = () => {
            try {
                if (video.videoWidth === 0 || video.videoHeight === 0) {
                    throw new Error('Invalid video dimensions');
                }
                
                const ctx = canvas.getContext('2d');
                const rect = canvas.getBoundingClientRect();
                
                canvas.width = rect.width || 400;
                canvas.height = rect.height || 225;
                
                // Calculate aspect ratio
                const videoAspect = video.videoWidth / video.videoHeight;
                const canvasAspect = canvas.width / canvas.height;
                
                let drawWidth, drawHeight, offsetX, offsetY;
                
                if (videoAspect > canvasAspect) {
                    drawWidth = canvas.width;
                    drawHeight = canvas.width / videoAspect;
                    offsetX = 0;
                    offsetY = (canvas.height - drawHeight) / 2;
                } else {
                    drawWidth = canvas.height * videoAspect;
                    drawHeight = canvas.height;
                    offsetX = (canvas.width - drawWidth) / 2;
                    offsetY = 0;
                }
                
                // Fill background
                ctx.fillStyle = '#2a2a2a';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                
                // Draw video frame
                ctx.drawImage(video, offsetX, offsetY, drawWidth, drawHeight);
                
                // Add subtle overlay to distinguish from placeholder
                ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                
                cleanup();
                clearTimeout(timeoutId);
                resolve();
                
            } catch (error) {
                cleanup();
                clearTimeout(timeoutId);
                reject(error);
            }
        };
        
        const handleError = (error) => {
            cleanup();
            clearTimeout(timeoutId);
            reject(new Error(`Video load error: ${error.type}`));
        };
        
        video.addEventListener('loadeddata', handleLoad);
        video.addEventListener('canplaythrough', handleLoad);
        video.addEventListener('error', handleError);
        
        video.currentTime = 0.5; // Seek to 0.5 seconds
        video.src = videoSrc;
    });
}

// Smooth scrolling for anchor links
function smoothScrollTo(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        const offsetTop = element.getBoundingClientRect().top + window.pageYOffset - 80;
        
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Handle window resize for responsive thumbnails
window.addEventListener('resize', debounce(() => {
    const currentWidth = window.innerWidth;
    if (Math.abs(currentWidth - (window.lastWidth || 0)) > 100) {
        console.log('Significant resize detected, regenerating thumbnails...');
        
        // Regenerate thumbnails with new dimensions
        const allAnimationItems = Array.from(animationItems);
        allAnimationItems.forEach((item, index) => {
            const canvas = item.querySelector('.thumbnail-canvas');
            if (canvas) {
                setupInitialThumbnail(canvas, index);
            }
        });
        
        window.lastWidth = currentWidth;
    }
}, 500));

// Debounce utility function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Enhanced error handling
window.addEventListener('error', function(e) {
    if (e.target && e.target.tagName === 'VIDEO') {
        console.warn('Video failed to load:', e.target.src);
    }
}, true);

// Add intersection observer for lazy thumbnail generation
if ('IntersectionObserver' in window) {
    const thumbnailObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const canvas = entry.target.querySelector('.thumbnail-canvas');
                if (canvas && !canvas.dataset.processed) {
                    canvas.dataset.processed = 'true';
                    // Thumbnail is already set up in generateAllVideoThumbnails
                }
            }
        });
    }, { threshold: 0.1 });

    animationItems.forEach(item => {
        thumbnailObserver.observe(item);
    });
}

// Utility function to check if all thumbnails are visible
function checkThumbnailVisibility() {
    const visibleThumbnails = Array.from(animationItems).filter(item => {
        const canvas = item.querySelector('.thumbnail-canvas');
        return canvas && canvas.width > 0 && canvas.height > 0;
    });
    
    console.log(`Visible thumbnails: ${visibleThumbnails.length}/${animationItems.length}`);
    return visibleThumbnails.length === animationItems.length;
}

// Debug function to check thumbnail status
function debugThumbnails() {
    console.log('=== THUMBNAIL DEBUG INFO ===');
    animationItems.forEach((item, index) => {
        const canvas = item.querySelector('.thumbnail-canvas');
        const videoSrc = item.getAttribute('data-video');
        const title = item.getAttribute('data-title');
        
        console.log(`Thumbnail ${index + 1}:`);
        console.log(`  Video: ${videoSrc}`);
        console.log(`  Title: ${title}`);
        console.log(`  Canvas: ${canvas ? 'present' : 'missing'}`);
        if (canvas) {
            console.log(`  Dimensions: ${canvas.width}x${canvas.height}`);
            console.log(`  Visible: ${canvas.offsetWidth}x${canvas.offsetHeight}`);
        }
    });
    console.log('=== END DEBUG INFO ===');
}

// Expose debug function to console
window.debugThumbnails = debugThumbnails;

// Final initialization check
setTimeout(() => {
    console.log('Portfolio loaded successfully!');
    console.log(`Total animation items: ${animationItems.length}`);
    console.log(`Total environment items: ${environmentItems.length}`);
    
    if (checkThumbnailVisibility()) {
        console.log('✓ All thumbnails are properly rendered');
    } else {
        console.log('⚠ Some thumbnails may not be visible');
        debugThumbnails();
    }
}, 1000);

