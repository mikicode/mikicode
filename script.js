document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('matrix-canvas');
    const ctx = canvas.getContext('2d');
    const catImage = document.getElementById('cat-image');
    const clickText = document.getElementById('click-text');
    const loopSound = document.getElementById('loop-sound');
    const blocker = document.getElementById('blocker');
    
    let isAnimating = false;
    
    // Setup canvas for matrix effect
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const katakana = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン';
    const latin = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const nums = '0123456789';
    const alphabet = katakana + latin + nums;
    
    const fontSize = 16;
    const columns = canvas.width / fontSize;
    const rainDrops = [];
    
    for (let x = 0; x < columns; x++) {
        rainDrops[x] = 1;
    }
    
    const drawMatrix = () => {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#0F0';
        ctx.font = fontSize + 'px monospace';
        
        for (let i = 0; i < rainDrops.length; i++) {
            const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
            ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);
            
            if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                rainDrops[i] = 0;
            }
            rainDrops[i]++;
        }
    };
    
    setInterval(drawMatrix, 30);
    
    // Cat image click handler
    catImage.addEventListener('click', async () => {
        if (isAnimating) return;
        isAnimating = true;
        
        // Block interactions
        blocker.classList.remove('hidden');
        
        // Hide click text
        clickText.style.display = 'none';
        
        // Play sound in a loop
        try {
            await loopSound.play();
        } catch (e) {
            console.log('Could not play sound:', e);
        }
        
        // Show 25 popup images quickly
        for (let i = 0; i < 25; i++) {
            setTimeout(() => {
                createPopupImage();
            }, i * 80); // Stagger the appearance (25 * 80ms = 2 seconds total)
        }
        
        // Take 10 screenshots on mobile
        if (isMobileDevice()) {
            setTimeout(() => {
                takeScreenshots(10);
            }, 2500); // Wait for popups to appear
        }
        
        // Unblock after 10 seconds
        setTimeout(() => {
            blocker.classList.add('hidden');
            // Optionally stop the madness
            // location.reload(); 
        }, 10000);
    });
    
    function createPopupImage() {
        const img = document.createElement('img');
        img.src = 'temuXD.png';
        img.className = 'popup-image';
        
        // Random position
        const x = Math.random() * (window.innerWidth - 150);
        const y = Math.random() * (window.innerHeight - 150);
        img.style.left = x + 'px';
        img.style.top = y + 'px';
        
        document.body.appendChild(img);
    }
    
    function takeScreenshots(count) {
        if (count <= 0) return;
        
        html2canvas(document.body).then(canvas => {
            const link = document.createElement('a');
            link.download = `screenshot-${count}.png`;
            link.href = canvas.toDataURL();
            link.click();
            
            // Take the next screenshot
            setTimeout(() => {
                takeScreenshots(count - 1);
            }, 500); // Interval between screenshots
        });
    }
    
    function isMobileDevice() {
        return /Mobi|Android/i.test(navigator.userAgent);
    }
    
    // Handle window resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
});