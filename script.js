// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
    
    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Intro Animations
    const tlIntro = gsap.timeline();

    tlIntro.from(".nav-container", {
        y: -100,
        opacity: 0,
        duration: 0.8,
        ease: "back.out(1.5)"
    })
    .from(".greeting", {
        scale: 0.5,
        opacity: 0,
        duration: 0.6,
        ease: "back.out(2)"
    }, "-=0.4")
    .from(".main-title", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
    }, "-=0.4")
    .from(".subtitle", {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out"
    }, "-=0.6")
    .from(".hero-desc", {
        opacity: 0,
        duration: 0.6
    }, "-=0.4")
    .from(".hero-cta a", {
        scale: 0.8,
        opacity: 0,
        stagger: 0.2,
        duration: 0.5,
        ease: "back.out(1.7)"
    }, "-=0.2")
    .from(".hero-visual", {
        scale: 0,
        rotation: 10,
        opacity: 0,
        duration: 1,
        ease: "back.out(1.3)"
    }, "-=0.8");


    // Background Shapes Float Animation
    gsap.to(".hero-blob", {
        scale: 1.05,
        rotation: 3,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    gsap.to(".smiley", {
        rotation: 15,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    // Scroll Animations
    // Section Headers
    gsap.utils.toArray('.section-header').forEach(header => {
        gsap.fromTo(header, 
            { y: 50, opacity: 0 },
            {
                scrollTrigger: {
                    trigger: header,
                    start: "top 85%",
                },
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: "power3.out"
            }
        );
        
        const squiggle = header.querySelector('.squiggle');
        if(squiggle) {
            gsap.fromTo(squiggle, 
                { scaleX: 0 },
                {
                    scrollTrigger: {
                        trigger: header,
                        start: "top 85%",
                    },
                    scaleX: 1,
                    transformOrigin: "left center",
                    duration: 1,
                    ease: "power3.out",
                    delay: 0.2
                }
            );
        }
    });

    // About Section
    gsap.fromTo(".about-text", 
        { x: -50, opacity: 0 },
        {
            scrollTrigger: {
                trigger: ".about-grid",
                start: "top 80%",
            },
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: "back.out(1.2)"
        }
    );

    gsap.fromTo(".about-visual .sticker-card", 
        { y: 50, rotation: -5, opacity: 0 },
        {
            scrollTrigger: {
                trigger: ".about-grid",
                start: "top 80%",
            },
            y: 0,
            rotation: 0,
            opacity: 1,
            duration: 0.8,
            ease: "back.out(1.2)"
        }
    );

    // Skills Stagger
    gsap.fromTo(".skills-grid span", 
        { y: 30, opacity: 0 },
        {
            scrollTrigger: {
                trigger: ".skills-grid",
                start: "top 85%",
            },
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.6,
            ease: "back.out(1.2)"
        }
    );

    // Project Cards
    gsap.fromTo(".project-card", 
        { y: 50, rotation: 2, opacity: 0 },
        {
            scrollTrigger: {
                trigger: ".projects-container",
                start: "top 85%",
            },
            y: 0,
            rotation: 0,
            opacity: 1,
            stagger: 0.2,
            duration: 0.8,
            ease: "back.out(1.2)"
        }
    );

});
