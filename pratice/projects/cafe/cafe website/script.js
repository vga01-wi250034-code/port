gsap.registerPlugin(ScrollTrigger);

window.addEventListener('load', () => {
    const tl = gsap.timeline();

    // 1. Loader & Main Entrance
    tl.to(".loader-logo", { opacity: 1, duration: 1.5 })
      .to(".video-loader", { y: "-100%", duration: 1.2, ease: "expo.inOut", delay: 1 })
      .to(".main-wrapper", { opacity: 1, duration: 1 }, "-=0.5");

    // 2. Parallax Animations (Combined)
    ScrollTrigger.matchMedia({
        "(min-width: 800px)": function() {
            gsap.utils.toArray(".scroll-parallax").forEach(card => {
                gsap.to(card, { scrollTrigger: { trigger: card, scrub: 1 }, y: -60 });
            });
            gsap.utils.toArray(".scroll-parallax-fast").forEach(card => {
                gsap.to(card, { scrollTrigger: { trigger: card, scrub: 1 }, y: -150 });
            });
        },
        "(max-width: 799px)": function() {
            gsap.utils.toArray(".scroll-parallax, .scroll-parallax-fast").forEach(card => {
                gsap.set(card, { y: 0 }); 
            });
        }
    });

    
    const reveals = [".animate-up", ".animate-left", ".animate-right", ".animate-reveal"];
    reveals.forEach(selector => {
        gsap.utils.toArray(selector).forEach(el => {
            gsap.from(el, {
                scrollTrigger: { trigger: el, start: "top 85%" },
                y: selector === ".animate-up" ? 60 : 0,
                x: selector === ".animate-left" ? -100 : (selector === ".animate-right" ? 100 : 0),
                opacity: 0,
                duration: 1.5,
                ease: "power3.out"
            });
        });
    });
});


function filterMenu(cat) {
  
    const buttons = document.querySelectorAll('.filter-bar button');
    buttons.forEach(btn => {
        btn.classList.remove('active');
        
        if(btn.innerText.toLowerCase().includes(cat) || (cat === 'all' && btn.innerText === 'All')) {
            btn.classList.add('active');
        }
    });

    
    const cards = document.querySelectorAll('.menu-card');
    cards.forEach(card => {
        if (cat === 'all' || card.classList.contains(cat)) {
            card.style.display = 'block';
            gsap.fromTo(card, {opacity: 0}, {opacity: 1, duration: 0.5});
        } else {
            card.style.display = 'none';
        }
    });
}
