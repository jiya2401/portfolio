document.addEventListener('DOMContentLoaded', () => {

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Toggle icon
            const icon = hamburger.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                hamburger.querySelector('i').classList.remove('fa-times');
                hamburger.querySelector('i').classList.add('fa-bars');
            }
        });
    });

    // Dynamic Year in Footer
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // Date today for newspaper edition formatting
    const editionDateSpan = document.getElementById('edition-date');
    if (editionDateSpan) {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        editionDateSpan.textContent = new Date().toLocaleDateString('en-US', options);
    }

    // Smooth Scroll for Navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId && targetId !== '#') {
                const targetArea = document.querySelector(targetId);
                if (targetArea) {
                    targetArea.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Intersection Observer for snappy structural appearing animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-snap').forEach(el => {
        observer.observe(el);
    });

    // Neural Web Background Effect
    const neuralCanvas = document.getElementById('neuralWeb');
    if (neuralCanvas) {
        const neuralCtx = neuralCanvas.getContext('2d');
        let nW, nH, nodes;

        function neuralResize(){
            nW = neuralCanvas.width = window.innerWidth;
            nH = neuralCanvas.height = window.innerHeight;
        }

        function neuralInit(){
            neuralResize();
            nodes = Array(38).fill(0).map(() => ({
                x: Math.random() * nW,
                y: Math.random() * nH,
                vx: (Math.random() - 0.5) * 0.25,
                vy: (Math.random() - 0.5) * 0.25,
                r: 1.2 + Math.random() * 2,
                pulse: Math.random() * Math.PI * 2
            }));
        }

        function neuralDraw(){
            neuralCtx.clearRect(0, 0, nW, nH);

            nodes.forEach(n => {
                n.x += n.vx;
                n.y += n.vy;
                n.pulse += 0.02;
                if(n.x < 0 || n.x > nW) n.vx *= -1;
                if(n.y < 0 || n.y > nH) n.vy *= -1;
            });

            for(let i = 0; i < nodes.length; i++){
                for(let j = i + 1; j < nodes.length; j++){
                    const dx = nodes[i].x - nodes[j].x;
                    const dy = nodes[i].y - nodes[j].y;
                    const dist = Math.sqrt(dx*dx + dy*dy);
                    if(dist < 200){
                        neuralCtx.strokeStyle = `rgba(0,229,255,${(1 - dist/200) * 0.6})`; 
                        neuralCtx.lineWidth = 0.6;
                        neuralCtx.beginPath();
                        neuralCtx.moveTo(nodes[i].x, nodes[i].y);
                        neuralCtx.lineTo(nodes[j].x, nodes[j].y);
                        neuralCtx.stroke();
                    }
                }
            }

            nodes.forEach((n, i) => {
                if(i % 4 === 0){
                    const glow = neuralCtx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 5);
                    glow.addColorStop(0, `rgba(0,229,255,${0.08 + Math.sin(n.pulse)*0.25})`); 
                    glow.addColorStop(1, 'transparent');
                    neuralCtx.fillStyle = glow;
                    neuralCtx.beginPath();
                    neuralCtx.arc(n.x, n.y, n.r * 5, 0, Math.PI * 2);
                    neuralCtx.fill();
                }
                neuralCtx.beginPath();
                neuralCtx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
                neuralCtx.fillStyle = `rgba(0,229,255,${0.3 + Math.sin(n.pulse)*0.4})`; 
                neuralCtx.fill();
            });

            requestAnimationFrame(neuralDraw);
        }

        neuralInit();
        neuralDraw();
        window.addEventListener('resize', () => { neuralInit(); });
    }

    // 3D Tilt Effect for Project Cards
    const tiltElements = document.querySelectorAll('.hard-shadow-hover');
    tiltElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Limit rotation strictly to 5 degrees
            const rotateX = ((y - centerY) / centerY) * -5;
            const rotateY = ((x - centerX) / centerX) * 5;
            
            el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        
        el.addEventListener('mouseleave', () => {
            el.style.transform = '';
        });
    });

  // JOURNEY TIMELINE
    document.querySelectorAll('.tl-item').forEach(item => {
        item.addEventListener('click', () => {
            const detail = item.querySelector('.tl-detail');
            const isOpen = detail.style.display === 'block';
            document.querySelectorAll('.tl-detail').forEach(d => d.style.display = 'none');
            document.querySelectorAll('.tl-item').forEach(i => i.classList.remove('active'));
            if(!isOpen){
                detail.style.display = 'block';
                item.classList.add('active');
            }
        });
    });
});