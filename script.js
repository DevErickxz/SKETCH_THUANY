document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector("#nav");
  const burger = document.querySelector("#burgerBtn");
  const drawer = document.querySelector("#drawer");

  const initializeIcons = () => {
    if (typeof lucide === "undefined") return false;
    lucide.createIcons();
    return true;
  };

  if (!initializeIcons()) {
    let attempts = 0;
    const iconTimer = window.setInterval(() => {
      attempts += 1;
      if (initializeIcons() || attempts >= 10) {
        window.clearInterval(iconTimer);
      }
    }, 200);
  }

  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 700,
      easing: "ease-out-cubic",
      once: true,
      offset: 60,
    });
  }

  const updateNav = () => {
    nav?.classList.toggle("scrolled", window.scrollY > 40);
  };

  window.addEventListener("scroll", updateNav, { passive: true });
  updateNav();

  if (burger && drawer) {
    let drawerOpen = false;

    const setDrawer = (open) => {
      drawerOpen = open;
      drawer.classList.toggle("open", open);
      document.body.classList.toggle("menu-open", open);
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");

      const bars = burger.querySelectorAll("span");
      bars[0].style.transform = open
        ? "translateY(6.5px) rotate(45deg)"
        : "";
      bars[1].style.opacity = open ? "0" : "";
      bars[2].style.transform = open
        ? "translateY(-6.5px) rotate(-45deg)"
        : "";
    };

    burger.addEventListener("click", () => setDrawer(!drawerOpen));

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawer(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && drawerOpen) {
        setDrawer(false);
        burger.focus();
      }
    });

    window.addEventListener(
      "resize",
      () => {
        if (window.innerWidth > 900 && drawerOpen) setDrawer(false);
      },
      { passive: true },
    );
  }

  document.querySelectorAll(".acc__trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".acc__item");
      const body = item?.querySelector(".acc__body");
      if (!item || !body) return;

      const willOpen = trigger.getAttribute("aria-expanded") !== "true";

      document.querySelectorAll(".acc__item").forEach((otherItem) => {
        const otherTrigger = otherItem.querySelector(".acc__trigger");
        const otherBody = otherItem.querySelector(".acc__body");
        otherTrigger?.setAttribute("aria-expanded", "false");
        if (otherBody) otherBody.style.maxHeight = "";
      });

      trigger.setAttribute("aria-expanded", String(willOpen));
      body.style.maxHeight = willOpen ? `${body.scrollHeight}px` : "";
    });
  });

  const gallery = document.querySelector(".galeria");

  if (gallery) {
    let dragging = false;
    let startX = 0;
    let startScroll = 0;

    const stopDragging = () => {
      dragging = false;
      gallery.style.cursor = "grab";
    };

    gallery.addEventListener("mousedown", (event) => {
      dragging = true;
      gallery.style.cursor = "grabbing";
      startX = event.pageX;
      startScroll = gallery.scrollLeft;
    });

    gallery.addEventListener("mouseleave", stopDragging);
    gallery.addEventListener("mouseup", stopDragging);
    gallery.addEventListener("mousemove", (event) => {
      if (!dragging) return;
      event.preventDefault();
      gallery.scrollLeft = startScroll - (event.pageX - startX) * 1.4;
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const selector = anchor.getAttribute("href");
      const target = selector ? document.querySelector(selector) : null;
      if (!target) return;

      event.preventDefault();
      const navHeight = Number.parseInt(
        getComputedStyle(document.documentElement).getPropertyValue(
          "--nav-height",
        ),
        10,
      );

      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - navHeight,
        behavior: "smooth",
      });
    });
  });

  const navLinks = document.querySelectorAll(".nav__links a");
  const sections = document.querySelectorAll("section[id]");

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          navLinks.forEach((link) => {
            const active = link.getAttribute("href") === `#${entry.target.id}`;
            link.toggleAttribute("aria-current", active);
          });
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }
});
