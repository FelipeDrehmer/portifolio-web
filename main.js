const loadPage = () => {

    const scroll = new LocomotiveScroll({
        el: document.querySelector('[data-scroll-container]'),
        smooth: true,
        smoothMobile: false, 
        multiplier: 1,
        lerp: 0.1, 
    });

    // ANIMAÇÕES DE ENTRADA (GSAP) 
    
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    gsap.set(".inicio-decoration-square", { opacity: 0, scale: 0, rotation: -90 });
    gsap.set(".inicio-main-container", { opacity: 0, y: 50 });
    gsap.set(".inicio-scroll-arrow", { opacity: 0, y: -20 });
    gsap.set(".inicio-text-detail", { opacity: 0, y: 30 });

    tl.to(".inicio-decoration-square", { 
        opacity: 1, 
        scale: 1, 
        rotation: 0, 
        duration: 0.8 
    })
    .to(".inicio-main-container", { 
        opacity: 1, 
        y: 0, 
        duration: 0.8 
    }, "-=0.4") 
    .to(".inicio-scroll-arrow", { 
        opacity: 1, 
        y: 0, 
        duration: 0.5 
    }, "-=0.3")
    .to(".inicio-text-detail", { 
        opacity: 1, 
        y: 0, 
        duration: 0.6 
    }, "-=0.3");

    // Anima uma vez quando o topo do elemento entra na viewport
    const revealOnce = (selector, fromVars, toVars, offsetRatio = 0.85) => {
        const el = document.querySelector(selector);
        if (!el) return;
        gsap.set(selector, fromVars);
        let done = false;
        scroll.on('scroll', (args) => {
            if (done) return;
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * offsetRatio) {
                done = true;
                gsap.to(selector, toVars);
            }
        });
    };

    const reveal = { opacity: 1, x: 0, y: 0, duration: 1.2, ease: "power3.out" };

    revealOnce(".projetos-title", { opacity: 0, y: 30 }, reveal);
    revealOnce(".projetos-card:nth-child(1)", { opacity: 0, x: -120 }, { ...reveal, ease: "back.out(1.4)" });
    revealOnce(".projetos-card:nth-child(2)", { opacity: 0, x: 120 }, { ...reveal, ease: "back.out(1.4)" });
    revealOnce(".projetos-texto-desc", { opacity: 0, y: 40 }, reveal);
    revealOnce(".sobre-mim-title", { opacity: 0, y: 30 }, reveal);
    revealOnce(".sobre-mim-left", { opacity: 0, x: -60 }, reveal);
    revealOnce(".sobre-mim-right", { opacity: 0, x: 60 }, reveal);

    // FIM DAS ANIMAÇÕES 

    // Botão Ver Projetos
    const btnProjetos = document.getElementById('btn-projetos');
    if (btnProjetos) {
        btnProjetos.addEventListener('click', () => {
            const projetosSection = document.querySelector('#projetos');
            if (projetosSection) {
                scroll.scrollTo(projetosSection, { offset: -55 });
            }
        });
    }

    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    let lastScrollY = 0;

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                scroll.scrollTo(targetSection);
            }
        });
    });

    const header = document.querySelector('header');

    scroll.on('scroll', (args) => {
        const scrollY = args.scroll.y;
        const windowHeight = window.innerHeight;

        //  ESCONDER/MOSTRAR HEADER 
        const scrollThreshold = 100; // Só começa a esconder após 100px
        
        if (scrollY > lastScrollY && scrollY > scrollThreshold) {
            // Scroll para baixo - esconde
            header.classList.add('header-hidden');
        } else {
            // Scroll para cima - mostra
            header.classList.remove('header-hidden');
        }
        lastScrollY = scrollY;

        //  NAVEGACAO ATIVA 
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop - windowHeight / 2 && 
                scrollY < sectionTop + sectionHeight - windowHeight / 2) {
                
                navLinks.forEach(link => link.classList.remove('active'));
                
                const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    });

    window.addEventListener('load', () => scroll.update());
    setTimeout(() => scroll.update(), 500);

    window.addEventListener('resize', () => {
        scroll.update();
    });

    //  MODAL 
    const modalButtons = document.querySelectorAll('[data-modal]');
    const modals = document.querySelectorAll('.modal-overlay');
    const modalCloseButtons = document.querySelectorAll('.modal-close');

    // Abrir modal
    modalButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const modalId = btn.getAttribute('data-modal');
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // Fechar modal pelo botão X
    modalCloseButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal-overlay');
            if (modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    // Fechar modal clicando fora
    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    // Fechar modal com ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            modals.forEach(modal => {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            });
        }
    });

};

document.addEventListener('DOMContentLoaded', () => {
    loadPage();
});
