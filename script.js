document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Hiệu ứng Cánh Hoa Rơi (Canvas) ---
    const canvas = document.getElementById('petalsCanvas');
    const ctx = canvas.getContext('2d');
    
    let width, height;
    let petals = [];
    
    // Cấu hình cánh hoa
    const petalCount = 30; // Số lượng cánh hoa đồng thời
    const petalColors = ['#ffb7b2', '#ffdac1', '#e2f0cb', '#b5ead7', '#c7ceea'];

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    
    window.addEventListener('resize', resize);
    resize();

    class Petal {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * width;
            this.y = Math.random() * -height; // Bắt đầu từ trên màn hình
            this.size = Math.random() * 10 + 5; // Kích thước ngẫu nhiên
            this.speedY = Math.random() * 1 + 0.5; // Tốc độ rơi
            this.speedX = Math.random() * 1 - 0.5; // Tốc độ bay ngang
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 2 - 1;
            this.color = petalColors[Math.floor(Math.random() * petalColors.length)];
            this.opacity = Math.random() * 0.5 + 0.3;
        }

        update() {
            this.y += this.speedY;
            this.x += this.speedX;
            this.rotation += this.rotationSpeed;

            // Nếu rơi xuống dưới đáy màn hình, reset lên trên
            if (this.y > height) {
                this.reset();
            }
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate((this.rotation * Math.PI) / 180);
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = this.color;
            
            // Vẽ hình cánh hoa đơn giản (hình bầu dục)
            ctx.beginPath();
            ctx.ellipse(0, 0, this.size, this.size / 2, 0, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.restore();
        }
    }

    // Khởi tạo cánh hoa
    for (let i = 0; i < petalCount; i++) {
        petals.push(new Petal());
    }

    // Vòng lặp animation
    function animate() {
        ctx.clearRect(0, 0, width, height);
        petals.forEach(petal => {
            petal.update();
            petal.draw();
        });
        requestAnimationFrame(animate);
    }
    animate();


    // --- 2. Hiệu ứng Fade-in khi cuộn (Intersection Observer) ---
    const observerOptions = {
        threshold: 0.1, // Kích hoạt khi 10% phần tử xuất hiện
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Nếu muốn chỉ chạy 1 lần thì uncomment dòng dưới:
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));


    // --- 3. Điều khiển Nhạc nền ---
    const musicBtn = document.getElementById('musicToggle');
    const bgMusic = document.getElementById('bgMusic');
    const icon = musicBtn.querySelector('i');

    let isPlaying = false;

    musicBtn.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            icon.classList.remove('fa-pause');
            icon.classList.add('fa-play');
            musicBtn.style.opacity = '0.7';
        } else {
            bgMusic.play().catch(e => console.log("Cần tương tác người dùng để phát nhạc"));
            icon.classList.remove('fa-play');
            icon.classList.add('fa-pause');
            musicBtn.style.opacity = '1';
        }
        isPlaying = !isPlaying;
    });

    // --- 4. Hiệu ứng Parallax nhẹ cho Hero Text (Cinematic) ---
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const heroText = document.querySelector('.hero-content');
        // Di chuyển text chậm hơn tốc độ cuộn
        if (scrolled < window.innerHeight) {
            heroText.style.transform = `translateY(${scrolled * 0.3}px)`;
            heroText.style.opacity = 1 - (scrolled / 700);
        }
    });

});