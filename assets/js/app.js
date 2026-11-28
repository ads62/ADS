/* ADS — Agência Digital & Sites
   Navegação, índice de projetos e visualizador interativo.
   Movimento coreografado: entrada do hero, revelações no scroll e interações discretas. */
(() => {
  "use strict";

  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const hasGSAP = Boolean(window.gsap && window.ScrollTrigger);
  const hasLenis = Boolean(window.Lenis);

  const projects = {
    otica: {
      name: "Ótica Real Santa Rita",
      category: "Ótica · Santa Rita do Sapucaí, MG",
      image: "assets/img/projects/otica.jpg",
      imageAlt: "Tela inicial do site Ótica Real Santa Rita",
      url: "https://www.oticarealsrs.com.br/"
    },
    guinchos: {
      name: "Rápido's Auto Socorro",
      category: "Guincho 24h · Pouso Alegre, MG",
      image: "assets/img/projects/guinchos.jpg",
      imageAlt: "Tela inicial do site Rápido's Auto Socorro",
      url: "https://rapidosguinchos.vercel.app/"
    },
    karina: {
      name: "Karina Melo",
      category: "Estética avançada · Pouso Alegre, MG",
      image: "assets/img/projects/karina.jpg",
      imageAlt: "Tela inicial do site Karina Melo",
      url: "https://karina-melo.vercel.app/"
    },
    lumina: {
      name: "Clínica Lumina",
      category: "Clínica de estética · Divinópolis, MG",
      image: "assets/img/projects/lumina.jpg",
      imageAlt: "Tela inicial do site Clínica Lumina",
      url: "https://clinica-lumina-cyan.vercel.app/"
    },
    solar: {
      name: "Mais Energia Solar",
      category: "Energia solar · Pouso Alegre, MG",
      image: "assets/img/projects/solar.jpg",
      imageAlt: "Tela inicial do site Mais Energia Solar",
      url: "https://energia-solar-three-mu.vercel.app/"
    }
  };

  let lenis = null;
  let lastFocused = null;
  let currentProjectUrl = "";

  if (hasGSAP) window.gsap.registerPlugin(window.ScrollTrigger);

  /* ------------------------------------------------------------------ */
  /* Smooth scroll                                                       */
  /* ------------------------------------------------------------------ */

  if (hasLenis && !reduceMotion) {
    lenis = new window.Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false
    });

    if (hasGSAP) {
      lenis.on("scroll", window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => lenis.raf(time * 1000));
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => {
        lenis.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }
  }

  /* ------------------------------------------------------------------ */
  /* Navigation                                                          */
  /* ------------------------------------------------------------------ */

  const navToggle = document.querySelector(".nav-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  function closeMenu() {
    if (!mobileMenu || mobileMenu.hidden || !navToggle) return;
    mobileMenu.hidden = true;
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Abrir menu");
  }

  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", () => {
      const open = mobileMenu.hidden;
      mobileMenu.hidden = !open;
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    });
    mobileMenu.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 980) closeMenu();
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const id = link.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      closeMenu();
      const offset = -84;
      if (lenis) lenis.scrollTo(target, { offset, duration: 1.05 });
      else window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY + offset,
        behavior: reduceMotion ? "auto" : "smooth"
      });
      history.replaceState(null, "", id);
    });
  });

  /* ------------------------------------------------------------------ */
  /* Lead capsule → WhatsApp                                             */
  /* ------------------------------------------------------------------ */

  const leadForm = document.querySelector("[data-lead-form]");
  if (leadForm) {
    leadForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const input = leadForm.querySelector("input");
      const detail = input ? input.value.trim() : "";
      const message = detail
        ? `Olá! Vim pelo site da ADS e quero um site. Meu projeto: ${detail}`
        : "Olá! Vim pelo site da ADS e quero um site.";
      window.open(
        `https://wa.me/553599679059?text=${encodeURIComponent(message)}`,
        "_blank",
        "noopener,noreferrer"
      );
    });
  }

  /* ------------------------------------------------------------------ */
  /* Motion                                                              */
  /* ------------------------------------------------------------------ */

  if (!reduceMotion) {
    if (hasGSAP) {
      const gsap = window.gsap;
      const mm = gsap.matchMedia();

      /* Entrada cinematográfica do primeiro frame. */
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.timeline({ defaults: { ease: "power3.out" } })
          .fromTo(".site-header__inner > *", { y: -10, opacity: 0 }, {
            y: 0,
            opacity: 1,
            stagger: 0.06,
            duration: 0.65
          }, 0.08)
          .fromTo(".hero h1 .hero__line", {
            y: 60,
            opacity: 0,
            clipPath: "inset(0 0 100% 0)"
          }, {
            y: 0,
            opacity: 1,
            clipPath: "inset(0 0 0% 0)",
            duration: 1,
            stagger: 0.12
          })
          .fromTo(".hero__lead", { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, "-=0.6")
          .fromTo(".hero__actions", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75 }, "-=0.6")
          .fromTo(".showcase", {
            y: 72,
            opacity: 0,
            scale: 0.965,
            rotate: 1.5
          }, {
            y: 0,
            opacity: 1,
            scale: 1,
            rotate: 0,
            duration: 1.25
          }, "-=1.05")
          .fromTo(".showcase__index", { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.5 }, "-=0.55");

        const progress = document.createElement("div");
        progress.className = "scroll-progress";
        progress.setAttribute("aria-hidden", "true");
        document.body.appendChild(progress);
        gsap.to(progress, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { start: 0, end: "max", scrub: 0.35 }
        });

        gsap.utils.toArray(".section-head h2").forEach((heading) => {
          gsap.fromTo(heading, {
            y: 34,
            opacity: 0,
            clipPath: "inset(0 0 100% 0)"
          }, {
            y: 0,
            opacity: 1,
            clipPath: "inset(0 0 0% 0)",
            duration: 0.95,
            ease: "power3.out",
            scrollTrigger: { trigger: heading, start: "top 86%", once: true }
          });
        });

        gsap.fromTo(".carousel", {
          y: 64,
          opacity: 0,
          scale: 0.965
        }, {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".projects", start: "top 78%", once: true }
        });

        gsap.fromTo(".carousel__controls > *", {
          y: 14,
          opacity: 0
        }, {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: { trigger: ".carousel", start: "top 70%", once: true }
        });

        gsap.fromTo(".insta-embed", {
          y: 26,
          opacity: 0
        }, {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: { trigger: ".insta-embeds", start: "top 88%", once: true }
        });

        gsap.to(".insta-profile-link span", {
          x: 3,
          y: -3,
          duration: 1.5,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1
        });

        gsap.utils.toArray(".feature").forEach((row) => {
          const num = row.querySelector(".feature__num");
          if (!num) return;
          gsap.fromTo(num, { x: -12, opacity: 0 }, {
            x: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: { trigger: row, start: "top 88%", once: true }
          });
        });

        gsap.fromTo(".footer__grid > div", {
          y: 24,
          opacity: 0
        }, {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: { trigger: ".site-footer", start: "top 82%", once: true }
        });
      });

      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.to(".hero__intro", {
          yPercent: -10,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true
          }
        });

        gsap.fromTo(".showcase__frame img", {
          yPercent: -4,
          scale: 1.08
        }, {
          yPercent: 5,
          scale: 1.08,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true
          }
        });

        const features = document.querySelector('[data-scene="features"]');
        if (features) {
          gsap.fromTo(features.querySelectorAll(".feature"), {
            y: 48,
            opacity: 0
          }, {
            y: 0,
            opacity: 1,
            stagger: 0.14,
            duration: 0.8,
            scrollTrigger: {
              trigger: features,
              start: "top 74%",
              end: "bottom 70%",
              scrub: 1
            }
          });
        }

        gsap.utils.toArray(".pair").forEach((pair) => {
          const media = pair.querySelector(".pair__stage");
          const copy = pair.querySelector(".pair__copy");
          const copyParts = copy ? Array.from(copy.children) : [];
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: pair,
              start: "top 82%",
              end: "bottom 42%",
              scrub: 1
            }
          });
          if (media) {
            tl.fromTo(media, { y: 80, opacity: 0, scale: 0.96 }, {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.9
            }, 0);
          }
          if (copyParts.length) {
            tl.fromTo(copyParts, { y: 30, opacity: 0 }, {
              y: 0,
              opacity: 1,
              stagger: 0.1,
              duration: 0.7
            }, 0.15);
          }
        });

        const quote = document.querySelector('[data-scene="quote"]');
        if (quote) {
          gsap.timeline({
            scrollTrigger: {
              trigger: quote,
              start: "top 78%",
              end: "bottom 60%",
              scrub: 1
            }
          })
            .fromTo(quote.querySelector("blockquote"), {
              y: 44,
              opacity: 0,
              filter: "blur(10px)"
            }, {
              y: 0,
              opacity: 1,
              filter: "blur(0px)",
              duration: 0.9
            })
            .fromTo(quote.querySelectorAll(".quote-progress i"), {
              scaleX: 0
            }, {
              scaleX: 1,
              stagger: 0.16,
              duration: 0.65
            }, "-=0.5");
        }

        const closing = document.querySelector('[data-scene="closing"]');
        if (closing) {
          gsap.timeline({
            scrollTrigger: {
              trigger: closing,
              start: "top 72%",
              end: "bottom 70%",
              scrub: 1
            }
          })
            .fromTo(closing.querySelector(".centered h2"), {
              y: 40,
              opacity: 0
            }, {
              y: 0,
              opacity: 1,
              duration: 0.7
            })
            .fromTo(closing.querySelectorAll(".dark-card"), {
              y: 60,
              opacity: 0
            }, {
              y: 0,
              opacity: 1,
              stagger: 0.14,
              duration: 0.7
            }, "-=0.42");
        }

        document.querySelectorAll(".site-header__nav a[href^=\"#\"]").forEach((anchor) => {
          const section = document.querySelector(anchor.getAttribute("href"));
          if (!section) return;
          window.ScrollTrigger.create({
            trigger: section,
            start: "top 45%",
            end: "bottom 45%",
            onToggle: (self) => anchor.classList.toggle("is-current", self.isActive)
          });
        });
      });

      /* Magnetic discreto apenas nos controles principais. */
      if (finePointer) {
        gsap.utils.toArray(".icon-button, .pill--blue, .btn--primary, .carousel__nav, .insta-profile-link").forEach((el) => {
          el.addEventListener("mousemove", (event) => {
            const rect = el.getBoundingClientRect();
            const x = (event.clientX - rect.left - rect.width / 2) * 0.18;
            const y = (event.clientY - rect.top - rect.height / 2) * 0.18;
            gsap.to(el, { x, y, duration: 0.4, ease: "power2.out", overwrite: true });
          });
          el.addEventListener("mouseleave", () => {
            gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)", overwrite: true });
          });
        });
      }
    } else {
      root.classList.add("no-gsap");
      const reveals = Array.from(document.querySelectorAll(".reveal"));
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -12% 0px" });
      reveals.forEach((el) => observer.observe(el));
    }
  }

  /* ------------------------------------------------------------------ */
  /* Project carousel                                                    */
  /* ------------------------------------------------------------------ */

  const carousel = document.querySelector("[data-carousel]");
  if (carousel) {
    const track = carousel.querySelector("[data-carousel-track]");
    const slides = Array.from(carousel.querySelectorAll(".carousel__slide"));
    const dots = Array.from(carousel.querySelectorAll("[data-carousel-dot]"));
    const prevButton = carousel.querySelector("[data-carousel-prev]");
    const nextButton = carousel.querySelector("[data-carousel-next]");
    let slideIndex = 0;
    let slideTimer = null;
    let carouselPaused = false;

    function showSlide(index, immediate = false) {
      if (!track || !slides.length) return;
      slideIndex = (index + slides.length) % slides.length;
      const offset = -slideIndex * 100;

      if (hasGSAP && !reduceMotion && !immediate) {
        window.gsap.to(track, {
          xPercent: offset,
          duration: 1.05,
          ease: "power3.inOut",
          overwrite: true
        });
      } else {
        track.style.transform = `translateX(${offset}%)`;
      }

      slides.forEach((slide, i) => {
        const active = i === slideIndex;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", String(!active));
        slide.tabIndex = active ? 0 : -1;
      });
      dots.forEach((dot, i) => dot.setAttribute("aria-selected", String(i === slideIndex)));
    }

    function scheduleSlides() {
      if (reduceMotion || slideTimer) return;
      slideTimer = window.setInterval(() => {
        if (carouselPaused || document.hidden || document.body.classList.contains("viewer-open")) return;
        showSlide(slideIndex + 1);
      }, 4600);
    }

    if (prevButton) prevButton.addEventListener("click", () => showSlide(slideIndex - 1));
    if (nextButton) nextButton.addEventListener("click", () => showSlide(slideIndex + 1));
    dots.forEach((dot, i) => dot.addEventListener("click", () => showSlide(i)));

    carousel.addEventListener("mouseenter", () => { carouselPaused = true; });
    carousel.addEventListener("mouseleave", () => { carouselPaused = false; });
    carousel.addEventListener("focusin", () => { carouselPaused = true; });
    carousel.addEventListener("focusout", (event) => {
      if (!carousel.contains(event.relatedTarget)) carouselPaused = false;
    });
    carousel.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        showSlide(slideIndex + 1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        showSlide(slideIndex - 1);
      }
    });

    showSlide(0, true);
    scheduleSlides();
  }

  /* ------------------------------------------------------------------ */
  /* In-site project viewer                                              */
  /* ------------------------------------------------------------------ */

  const viewer = document.getElementById("project-viewer");
  const iframe = document.getElementById("viewer-iframe");
  const viewerTitle = document.getElementById("viewer-title");
  const viewerSubtitle = document.getElementById("viewer-subtitle");
  const viewerExternal = document.getElementById("viewer-external");
  const viewerLoading = document.querySelector("[data-viewer-loading]");
  const closeButton = document.querySelector("[data-viewer-close]");
  const reloadButton = document.querySelector("[data-viewer-reload]");

  function openProject(key) {
    const project = projects[key];
    if (!project || !viewer || !iframe) return;

    lastFocused = document.activeElement;
    currentProjectUrl = project.url;

    viewerTitle.textContent = project.name;
    viewerSubtitle.textContent = project.category;
    viewerExternal.href = project.url;
    viewerLoading.classList.remove("is-hidden");
    iframe.title = `${project.name} — navegação dentro da ADS`;

    viewer.hidden = false;
    viewer.setAttribute("aria-hidden", "false");
    viewer.classList.add("is-open");
    document.body.classList.add("viewer-open");
    if (lenis) lenis.stop();

    iframe.src = project.url;
    if (closeButton) closeButton.focus();
  }

  function closeProject() {
    if (!viewer || viewer.hidden) return;

    viewer.classList.remove("is-open");
    viewer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("viewer-open");
    if (lenis) lenis.start();

    iframe.src = "about:blank";
    currentProjectUrl = "";
    window.setTimeout(() => {
      viewer.hidden = true;
      viewerLoading.classList.remove("is-hidden");
    }, 200);

    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  document.querySelectorAll("[data-open-project]").forEach((button) => {
    button.addEventListener("click", () => openProject(button.dataset.openProject));
  });

  if (closeButton) closeButton.addEventListener("click", closeProject);
  if (reloadButton) {
    reloadButton.addEventListener("click", () => {
      if (currentProjectUrl) {
        viewerLoading.classList.remove("is-hidden");
        iframe.src = currentProjectUrl;
      }
    });
  }
  if (iframe) {
    iframe.addEventListener("load", () => viewerLoading.classList.add("is-hidden"));
  }

  document.addEventListener("keydown", (event) => {
    if (!viewer || viewer.hidden) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeProject();
      return;
    }
    if (event.key !== "Tab") return;

    const focusables = Array.from(viewer.querySelectorAll("button, a[href], iframe"));
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  /* ------------------------------------------------------------------ */
  /* Custom cursor                                                       */
  /* ------------------------------------------------------------------ */

  if (finePointer && !reduceMotion) {
    const dot = document.querySelector(".cursor-dot");
    const ring = document.querySelector(".cursor-ring");
    if (dot && ring) {
      let mouseX = window.innerWidth / 2;
      let mouseY = window.innerHeight / 2;
      let ringX = mouseX;
      let ringY = mouseY;

      window.addEventListener("mousemove", (event) => {
        mouseX = event.clientX;
        mouseY = event.clientY;
        dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
        root.classList.add("cursor-active");
      }, { passive: true });

      window.addEventListener("mouseout", (event) => {
        if (!event.relatedTarget) root.classList.remove("cursor-active");
      });

      document.addEventListener("pointerover", (event) => {
        if (event.target.closest("a, button, [data-cursor]")) root.classList.add("cursor-hover");
      });
      document.addEventListener("pointerout", (event) => {
        if (event.target.closest("a, button, [data-cursor]")) root.classList.remove("cursor-hover");
      });

      const render = () => {
        ringX += (mouseX - ringX) * 0.14;
        ringY += (mouseY - ringY) * 0.14;
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
        requestAnimationFrame(render);
      };
      requestAnimationFrame(render);
    }
  }

  window.addEventListener("load", () => {
    if (hasGSAP) window.ScrollTrigger.refresh();
  });
})();
