(function () {
    const header = document.querySelector(".site-header");
    const burger = document.getElementById("burger");
    const nav = document.getElementById("nav");
    const navLinks = Array.from(document.querySelectorAll("nav a"));
    const catalogRoot = document.getElementById("catalog-root");
    const modal = document.getElementById("modal");
    const modalImg = document.getElementById("modal-img");
    const modalFallback = document.getElementById("modal-fallback");
    const modalFallbackText = document.getElementById("modal-fallback-text");
    const modalTitle = document.getElementById("modal-title");
    const modalType = document.getElementById("modal-type");
    const modalStatus = document.getElementById("modal-status");
    const modalDescription = document.getElementById("modal-description");
    const modalFlavors = document.getElementById("modal-flavors");
    const modalConfigs = document.getElementById("modal-configs");
    const modalFlavorsEmpty = document.getElementById("modal-flavors-empty");
    const modalConfigsEmpty = document.getElementById("modal-configs-empty");
    const closeModalBtn = document.querySelector(".close");
    const hiddenAdminButton = document.getElementById("admin-entry");
    const footerLogo = document.getElementById("footer-logo");

    const { loadCatalogData, verifyAdminPassword, authorizeAdmin } = window.catalogStore;

    let catalogData = loadCatalogData();
    let productsById = new Map();
    let sectionObserver;

    const escapeHtml = (value) => String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");

    const renderCardImage = (product) => {
        if (product.image) {
            const imageClass = product.imageClass ? ` ${escapeHtml(product.imageClass)}` : "";
            return `<div class="img${imageClass}" style="background-image: linear-gradient(180deg, rgba(8, 17, 29, 0.12), rgba(8, 17, 29, 0.55)), url('${escapeHtml(product.image)}');"></div>`;
        }

        return `
            <div class="img product-art ${escapeHtml(product.visualClass || "")}">
                <span>${escapeHtml(product.fallbackText || product.title)}</span>
            </div>
        `;
    };

    const rebuildProductMap = () => {
        productsById = new Map(
            catalogData.flatMap((section) => section.products.map((product) => [product.id, product]))
        );
    };

    const renderCatalog = () => {
        rebuildProductMap();

        catalogRoot.innerHTML = catalogData.map((section) => `
            <section class="catalog-section" id="${escapeHtml(section.id)}">
                <div class="section-heading">
                    <p class="section-kicker">${escapeHtml(section.kicker)}</p>
                    <h2 class="section-title">${escapeHtml(section.title)}</h2>
                </div>

                <div class="cards">
                    ${section.products.map((product) => `
                        <article class="card">
                            ${renderCardImage(product)}
                            <div class="card-meta">
                                <span class="product-type">${escapeHtml(product.type)}</span>
                                <span class="status ${escapeHtml(product.state)}">${escapeHtml(product.statusLabel)}</span>
                            </div>
                            <h3>${escapeHtml(product.title)}</h3>
                            <p>${escapeHtml(product.shortDescription)}</p>
                            <button class="more-btn" type="button" data-product-id="${escapeHtml(product.id)}">
                                Подробнее
                            </button>
                        </article>
                    `).join("")}
                </div>
            </section>
        `).join("");

        const cards = document.querySelectorAll(".card");
        cards.forEach((card, index) => {
            card.style.setProperty("--card-delay", `${Math.min(index * 70, 420)}ms`);
        });
    };

    const fillList = (target, items, emptyNode) => {
        target.innerHTML = "";

        if (!items.length) {
            emptyNode.hidden = false;
            return;
        }

        emptyNode.hidden = true;

        items.forEach((item) => {
            const listItem = document.createElement("li");
            listItem.textContent = item;
            target.appendChild(listItem);
        });
    };

    const openModal = (product) => {
        modalTitle.textContent = product.title;
        modalType.textContent = product.type;
        modalDescription.textContent = product.fullDescription || product.shortDescription;
        modalStatus.textContent = product.statusLabel;
        modalStatus.className = `modal-chip modal-status ${product.state}`;

        fillList(modalFlavors, product.flavors || [], modalFlavorsEmpty);
        fillList(modalConfigs, product.configurations || [], modalConfigsEmpty);

        if (product.image) {
            modalImg.src = product.image;
            modalImg.alt = product.title;
            modalImg.hidden = false;
            modalFallback.hidden = true;
        } else {
            modalImg.hidden = true;
            modalFallback.hidden = false;
            modalFallback.className = `modal-fallback ${product.visualClass || ""}`;
            modalFallbackText.textContent = product.fallbackText || product.title;
        }

        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
    };

    const closeModal = () => {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-open");
    };

    const closeNav = () => {
        nav.classList.remove("active");
        burger.classList.remove("active");
        burger.setAttribute("aria-expanded", "false");
    };

    const syncHeader = () => {
        header.classList.toggle("scrolled", window.scrollY > 16);
    };

    const bindSectionObserver = () => {
        if (sectionObserver) {
            sectionObserver.disconnect();
        }

        const sections = navLinks
            .map((link) => document.querySelector(link.getAttribute("href")))
            .filter(Boolean);

        sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                    return;
                }

                const currentId = `#${entry.target.id}`;
                navLinks.forEach((link) => {
                    link.classList.toggle("active", link.getAttribute("href") === currentId);
                });
            });
        }, {
            threshold: 0.35,
            rootMargin: "-18% 0px -52% 0px"
        });

        sections.forEach((section) => sectionObserver.observe(section));
    };

    const requestAdminAccess = () => {
        const password = window.prompt("Введите пароль администратора");

        if (password === null) {
            return;
        }

        if (!verifyAdminPassword(password)) {
            window.alert("Неверный пароль.");
            return;
        }

        authorizeAdmin();
        window.location.href = "admin.html";
    };

    renderCatalog();
    bindSectionObserver();
    syncHeader();

    window.addEventListener("scroll", syncHeader);

    burger.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("active");
        burger.classList.toggle("active", isOpen);
        burger.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            const href = link.getAttribute("href");
            const target = document.querySelector(href);

            if (!target) {
                return;
            }

            event.preventDefault();

            const headerOffset = header.offsetHeight + 12;
            const top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;

            window.scrollTo({
                top,
                behavior: "smooth"
            });

            closeNav();
        });
    });

    catalogRoot.addEventListener("click", (event) => {
        const button = event.target.closest(".more-btn");

        if (!button) {
            return;
        }

        const product = productsById.get(button.dataset.productId);

        if (product) {
            openModal(product);
        }
    });

    closeModalBtn.addEventListener("click", closeModal);

    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && modal.classList.contains("open")) {
            closeModal();
        }
    });

    if (hiddenAdminButton) {
        hiddenAdminButton.addEventListener("click", requestAdminAccess);
    }

    if (footerLogo) {
        footerLogo.addEventListener("dblclick", requestAdminAccess);
    }

    window.addEventListener("storage", (event) => {
        if (event.key !== window.catalogStore.STORAGE_KEY) {
            return;
        }

        catalogData = loadCatalogData();
        renderCatalog();
        bindSectionObserver();
    });
})();
