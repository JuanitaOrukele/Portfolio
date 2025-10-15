gsap.registerPlugin(ScrollTrigger);

// Initial animations
gsap.to('.hero__content', {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: 'power2.out',
    delay: 0.2
});



// Scroll-based animations
ScrollTrigger.create({
    trigger: '.hero',
    start: 'top top',
    end: 'bottom top',
    onUpdate: (self) => {
        gsap.to('.hero__content', {
            y: self.progress * 100,
            opacity: 1 - self.progress,
            duration: 0.1
        });
    }
});

// Project section animations
const projects = document.querySelectorAll('.project');

projects.forEach(project => {
    // Background color transition
    ScrollTrigger.create({
        trigger: project,
        start: 'top center',
        onEnter: () => {
            gsap.to('body', {
                backgroundColor: project.dataset.color,
                duration: 0.6,
                ease: 'power2.out'
            });
        }
    });

    // Content animations
    gsap.to(project.querySelector('.project__content'), {
        scrollTrigger: {
            trigger: project,
            start: 'top 80%',
            end: 'top 20%',
            scrub: 1
        },
        opacity: 1,
        y: 0,
        duration: 0.6
    });

    // Media diagonal slide
    gsap.to(project.querySelector('.project__media'), {
        scrollTrigger: {
            trigger: project,
            start: 'top 80%',
            end: 'top 20%',
            scrub: 1
        },
        opacity: 1,
        x: 0,
        y: 0,
        duration: 0.8
    });
});

// Navigation items animations
const navItems = document.querySelectorAll('.nav__projects');

navItems.forEach((item, index) => {
    item.addEventListener('mouseenter', () => {
        gsap.to(item, {
            opacity: 1,
            duration: 0.3,
            ease: 'power2.out'
        });
    });

    item.addEventListener('mouseleave', () => {
        if (!item.classList.contains('active')) {
            gsap.to(item, {
                opacity: 0.6,
                duration: 0.3,
                ease: 'power2.out'
            });
        }
    });
});

// Update active nav item on scroll
ScrollTrigger.create({
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => {
        const sections = document.querySelectorAll('.project');
        sections.forEach((section, index) => {
            const rect = section.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.5 && rect.bottom > window.innerHeight * 0.5) {
                navItems.forEach(item => item.classList.remove('active'));
                navItems[index].classList.add('active');
            }
        });
    }
});

// Name animation on hover
document.querySelector('.name').addEventListener('mouseenter', () => {
    const timeline = gsap.timeline();
    
    timeline
        // Fade out all letters except U and I and last U
        .to('.letter:not(.u-letter, .i-letter, .u-last)', {
            opacity: 0,
            y: -8,
            duration: 0.3,
            stagger: 0.02,
            ease: 'power2.out'
        })
        // Move U and I together for UI
        .to(['.u-letter', '.i-letter'], {
            x: (index) => index === 0 ? 20 : -20,
            duration: 0.4,
            ease: 'back.out(1.7)'
        }, '-=0.2')
        // Add X next to the last U
        .fromTo('.x-letter', 
            { opacity: 0, x: -10 },
            { opacity: 1, x: 0, duration: 0.3 },
            '-=0.2'
        )
        // Add & between UI and UX
        .fromTo('.and-symbol',
            { opacity: 0, scale: 0.8 },
            { opacity: 1, scale: 1, duration: 0.3 },
            '-=0.2'
        );
});

document.querySelector('.name').addEventListener('mouseleave', () => {
    gsap.to(['.letter', '.x-letter', '.and-symbol'], {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.4,
        ease: 'power2.inOut'
    });
});

// Replace the statement animation section
gsap.to(['.statement__part-1', '.statement__part-2'], {
    opacity: 1,
    y: 0,
    duration: 1,
    stagger: 0.3,
    ease: 'power3.out',
    delay: 0.5
});

// Hero Slider
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero__slide');
    const dots = document.querySelectorAll('.hero__dot');
    const prevBtn = document.querySelector('.hero__nav-btn--prev');
    const nextBtn = document.querySelector('.hero__nav-btn--next');
    let currentSlide = 0;
    let slideInterval;

    // Initialize first slide
    slides[0].classList.add('active');
    dots[0].classList.add('active');

    // Set color theme for first dot
    const firstColor = slides[0].getAttribute('data-theme');
    dots[0].setAttribute('data-color', firstColor);

    function goToSlide(index) {
        // Remove active classes
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        // Add active classes to current slide and dot
        slides[index].classList.add('active');
        dots[index].classList.add('active');

        // Update dot color based on slide theme
        const color = slides[index].getAttribute('data-theme');
        dots[index].setAttribute('data-color', color);

        currentSlide = index;
    }

    function nextSlide() {
        const next = (currentSlide + 1) % slides.length;
        goToSlide(next);
    }

    function prevSlide() {
        const prev = currentSlide === 0 ? slides.length - 1 : currentSlide - 1;
        goToSlide(prev);
    }

    // Event listeners
    prevBtn.addEventListener('click', () => {
        clearInterval(slideInterval);
        prevSlide();
        startAutoSlide();
    });

    nextBtn.addEventListener('click', () => {
        clearInterval(slideInterval);
        nextSlide();
        startAutoSlide();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            clearInterval(slideInterval);
            goToSlide(index);
            startAutoSlide();
        });
    });

    // Auto slide function with GSAP
    function startAutoSlide() {
        slideInterval = setInterval(() => {
            // Use GSAP for smooth transitions
            gsap.to(slides[currentSlide], {
                opacity: 0,
                scale: 1.1,
                duration: 0.8,
                ease: "power2.inOut"
            });

            const nextIndex = (currentSlide + 1) % slides.length;

            gsap.fromTo(slides[nextIndex],
                {
                    opacity: 0,
                    scale: 0.9
                },
                {
                    opacity: 1,
                    scale: 1,
                    duration: 0.8,
                    ease: "power2.inOut"
                }
            );

            goToSlide(nextIndex);
        }, 5000);
    }

    // Start auto sliding
    startAutoSlide();

    // Pause auto slide on hover
    const sliderContainer = document.querySelector('.hero__slider');
    sliderContainer.addEventListener('mouseenter', () => {
        clearInterval(slideInterval);
    });

    sliderContainer.addEventListener('mouseleave', () => {
        startAutoSlide();
    });

    // Add scroll-based parallax effect
    ScrollTrigger.create({
        trigger: '.hero__slider',
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
        onUpdate: (self) => {
            gsap.to('.hero__slide.active img', {
                y: self.progress * 100,
                scale: 1 + (self.progress * 0.1),
                duration: 0.1
            });
        }
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initLogoRotation();
});