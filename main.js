document.addEventListener("DOMContentLoaded", () => {
    const WHATSAPP_NUMBER = "919899182903";

    // Mobile Menu Toggle (#menuToggle -> #navMenu with .open)
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");
    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", (e) => {
            e.stopPropagation();
            navMenu.classList.toggle("open");
        });

        navMenu.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("open");
            });
        });

        document.addEventListener("click", (e) => {
            if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                navMenu.classList.remove("open");
            }
        });
    }

    // 5-Photo Carousel
    const track = document.getElementById("carouselTrack");
    const prevBtn = document.getElementById("prevSlideBtn");
    const nextBtn = document.getElementById("nextSlideBtn");
    const slides = track ? track.querySelectorAll(".carousel-slide") : [];
    const indicators = document.querySelectorAll("#carouselIndicators .indicator");
    let currentIndex = 0;

    function updateCarousel() {
        if (!track || slides.length === 0) return;
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        indicators.forEach((dot, idx) => {
            dot.classList.toggle("active", idx === currentIndex);
        });
    }

    if (prevBtn && nextBtn && slides.length > 0) {
        prevBtn.addEventListener("click", () => {
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            updateCarousel();
        });

        nextBtn.addEventListener("click", () => {
            currentIndex = (currentIndex + 1) % slides.length;
            updateCarousel();
        });

        indicators.forEach((dot, idx) => {
            dot.addEventListener("click", () => {
                currentIndex = idx;
                updateCarousel();
            });
        });

        setInterval(() => {
            currentIndex = (currentIndex + 1) % slides.length;
            updateCarousel();
        }, 4500);
    }

    // Quick Seat Inquiry Form (#contactForm) -> Opens WhatsApp
    const contactForm = document.getElementById("contactForm");
    const inqStatus = document.getElementById("inqStatus");

    if (contactForm) {
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const name = (document.getElementById("inqName")?.value || "").trim();
            const phone = (document.getElementById("inqPhone")?.value || "").trim();
            const shift = (document.getElementById("inqShift")?.value || "").trim();
            const msg = (document.getElementById("inqMessage")?.value || "").trim();

            if (!name || !phone || !shift) {
                if (inqStatus) {
                    inqStatus.textContent = "Please fill Name, Mobile Number, and Preferred Shift.";
                }
                return;
            }

            const lines = [
                "Hello Colonel's Library & Study Circle (Main Branch, 4-Lane Road),",
                "Quick Seat Inquiry:",
                `- Name: ${name}`,
                `- Mobile: ${phone}`,
                `- Preferred Shift: ${shift}`
            ];

            if (msg) {
                lines.push(`- Note / Exam: ${msg}`);
            }

            const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
            window.open(waUrl, "_blank", "noopener,noreferrer");

            if (inqStatus) {
                inqStatus.textContent = "Opening WhatsApp with your seat inquiry details...";
            }
        });
    }

    // PWA Install Button: Sirf browser/web par dikhe, installed app mein bilkul nahi
    let deferredPrompt = null;
    const installBtn = document.getElementById("installAppBtn");

    function isAppInstalledOrStandalone() {
        return (
            window.matchMedia("(display-mode: standalone)").matches ||
            window.matchMedia("(display-mode: fullscreen)").matches ||
            window.navigator.standalone === true
        );
    }

    function hideInstallButton() {
        if (installBtn) {
            installBtn.style.display = "none";
        }
    }

    if (isAppInstalledOrStandalone()) {
        hideInstallButton();
    } else {
        hideInstallButton();
    }

    window.addEventListener("beforeinstallprompt", (event) => {
        if (isAppInstalledOrStandalone()) {
            hideInstallButton();
            return;
        }
        event.preventDefault();
        deferredPrompt = event;
        if (installBtn) {
            installBtn.style.display = "inline-flex";
        }
    });

    if (installBtn) {
        installBtn.addEventListener("click", async () => {
            if (isAppInstalledOrStandalone()) {
                hideInstallButton();
                return;
            }
            if (!deferredPrompt) return;

            deferredPrompt.prompt();
            await deferredPrompt.userChoice;
            deferredPrompt = null;
            hideInstallButton();
        });
    }

    window.addEventListener("appinstalled", () => {
        deferredPrompt = null;
        hideInstallButton();
    });

    window.matchMedia("(display-mode: standalone)").addEventListener("change", (e) => {
        if (e.matches) {
            hideInstallButton();
        }
    });
});
