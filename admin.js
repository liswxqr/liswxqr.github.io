(function () {
    const {
        STATUS_OPTIONS,
        deepClone,
        loadCatalogData,
        saveCatalogData,
        resetCatalogData,
        createEmptyProduct,
        createEmptySection,
        verifyAdminPassword,
        authorizeAdmin,
        isAdminAuthorized,
        logoutAdmin,
        setAdminPassword
    } = window.catalogStore;

    if (!isAdminAuthorized()) {
        const password = window.prompt("Введите пароль администратора");

        if (!password || !verifyAdminPassword(password)) {
            window.alert("Доступ запрещён.");
            window.location.href = "index.html";
            return;
        }

        authorizeAdmin();
    }

    let catalogData = loadCatalogData();
    let activeSectionId = catalogData[0]?.id || null;
    let activeProductId = catalogData[0]?.products[0]?.id || null;

    const sectionsContainer = document.getElementById("admin-sections");
    const sectionForm = document.getElementById("section-form");
    const productForm = document.getElementById("product-form");
    const passwordForm = document.getElementById("password-form");
    const addSectionBtn = document.getElementById("add-section-btn");
    const addProductBtn = document.getElementById("add-product-btn");
    const deleteSectionBtn = document.getElementById("delete-section-btn");
    const deleteProductBtn = document.getElementById("delete-product-btn");
    const exportBtn = document.getElementById("export-btn");
    const resetBtn = document.getElementById("reset-btn");
    const logoutBtn = document.getElementById("logout-admin");

    const sectionIdInput = document.getElementById("section-id");
    const sectionKickerInput = document.getElementById("section-kicker");
    const sectionTitleInput = document.getElementById("section-title");

    const productIdInput = document.getElementById("product-id");
    const productTitleInput = document.getElementById("product-title");
    const productTypeInput = document.getElementById("product-type");
    const productStateInput = document.getElementById("product-state");
    const productStatusLabelInput = document.getElementById("product-status-label");
    const productShortDescriptionInput = document.getElementById("product-short-description");
    const productFullDescriptionInput = document.getElementById("product-full-description");
    const productImageInput = document.getElementById("product-image");
    const productVisualClassInput = document.getElementById("product-visual-class");
    const productFallbackTextInput = document.getElementById("product-fallback-text");
    const productFlavorsInput = document.getElementById("product-flavors");
    const productConfigurationsInput = document.getElementById("product-configurations");
    const adminPasswordInput = document.getElementById("admin-password-input");

    const findSectionIndex = () => catalogData.findIndex((section) => section.id === activeSectionId);
    const getActiveSection = () => catalogData[findSectionIndex()] || null;
    const getActiveProductIndex = () => getActiveSection()?.products.findIndex((product) => product.id === activeProductId) ?? -1;
    const getActiveProduct = () => getActiveSection()?.products[getActiveProductIndex()] || null;

    const splitTextarea = (value) => String(value || "")
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean);

    const persist = () => {
        catalogData = saveCatalogData(catalogData);
    };

    const ensureSelection = () => {
        if (!catalogData.length) {
            const newSection = createEmptySection("Новая категория");
            catalogData = [newSection];
        }

        if (!catalogData.some((section) => section.id === activeSectionId)) {
            activeSectionId = catalogData[0].id;
        }

        const section = getActiveSection();
        if (!section) {
            activeProductId = null;
            return;
        }

        if (!section.products.length) {
            activeProductId = null;
            return;
        }

        if (!section.products.some((product) => product.id === activeProductId)) {
            activeProductId = section.products[0].id;
        }
    };

    const renderSidebar = () => {
        ensureSelection();

        sectionsContainer.innerHTML = catalogData.map((section) => `
            <div class="admin-section-block ${section.id === activeSectionId ? "active" : ""}" data-section-id="${section.id}">
                <button class="admin-section-head" type="button" data-action="select-section" data-section-id="${section.id}">
                    <span>${section.title}</span>
                    <small>${section.products.length} шт.</small>
                </button>

                <div class="admin-product-list">
                    ${section.products.map((product) => `
                        <button
                            class="admin-product-item ${product.id === activeProductId ? "active" : ""}"
                            type="button"
                            data-action="select-product"
                            data-section-id="${section.id}"
                            data-product-id="${product.id}">
                            <span>${product.title}</span>
                            <small>${product.statusLabel}</small>
                        </button>
                    `).join("")}
                </div>
            </div>
        `).join("");
    };

    const fillSectionForm = () => {
        const section = getActiveSection();

        sectionIdInput.value = section?.id || "";
        sectionKickerInput.value = section?.kicker || "";
        sectionTitleInput.value = section?.title || "";
    };

    const fillProductForm = () => {
        const product = getActiveProduct();
        const hasProduct = Boolean(product);

        productForm.querySelectorAll("input, textarea, select, button").forEach((element) => {
            if (element.id === "delete-product-btn") {
                element.disabled = !hasProduct;
                return;
            }

            if (element.type !== "submit") {
                element.disabled = !hasProduct;
            }
        });

        if (!product) {
            productIdInput.value = "";
            productTitleInput.value = "";
            productTypeInput.value = "";
            productStateInput.value = "in-stock";
            productStatusLabelInput.value = STATUS_OPTIONS["in-stock"];
            productShortDescriptionInput.value = "";
            productFullDescriptionInput.value = "";
            productImageInput.value = "";
            productVisualClassInput.value = "";
            productFallbackTextInput.value = "";
            productFlavorsInput.value = "";
            productConfigurationsInput.value = "";
            return;
        }

        productIdInput.value = product.id;
        productTitleInput.value = product.title;
        productTypeInput.value = product.type;
        productStateInput.value = product.state;
        productStatusLabelInput.value = product.statusLabel;
        productShortDescriptionInput.value = product.shortDescription;
        productFullDescriptionInput.value = product.fullDescription;
        productImageInput.value = product.image || "";
        productVisualClassInput.value = product.visualClass || "";
        productFallbackTextInput.value = product.fallbackText || "";
        productFlavorsInput.value = (product.flavors || []).join("\n");
        productConfigurationsInput.value = (product.configurations || []).join("\n");
    };

    const renderAll = () => {
        renderSidebar();
        fillSectionForm();
        fillProductForm();
    };

    const selectSection = (sectionId) => {
        activeSectionId = sectionId;
        activeProductId = getActiveSection()?.products[0]?.id || null;
        renderAll();
    };

    const selectProduct = (sectionId, productId) => {
        activeSectionId = sectionId;
        activeProductId = productId;
        renderAll();
    };

    sectionsContainer.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-action]");

        if (!button) {
            return;
        }

        if (button.dataset.action === "select-section") {
            selectSection(button.dataset.sectionId);
        }

        if (button.dataset.action === "select-product") {
            selectProduct(button.dataset.sectionId, button.dataset.productId);
        }
    });

    sectionForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const sectionIndex = findSectionIndex();
        if (sectionIndex < 0) {
            return;
        }

        const nextId = sectionIdInput.value.trim();
        if (!nextId) {
            window.alert("У категории должен быть ID.");
            return;
        }

        const duplicateSection = catalogData.find((section, index) => section.id === nextId && index !== sectionIndex);
        if (duplicateSection) {
            window.alert("Категория с таким ID уже существует.");
            return;
        }

        catalogData[sectionIndex] = {
            ...catalogData[sectionIndex],
            id: nextId,
            kicker: sectionKickerInput.value.trim() || "Каталог",
            title: sectionTitleInput.value.trim() || "Новая категория"
        };

        activeSectionId = nextId;
        persist();
        renderAll();
        window.alert("Категория сохранена.");
    });

    productForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const section = getActiveSection();
        const productIndex = getActiveProductIndex();

        if (!section || productIndex < 0) {
            return;
        }

        const nextId = productIdInput.value.trim();
        if (!nextId) {
            window.alert("У товара должен быть ID.");
            return;
        }

        const duplicate = catalogData
            .flatMap((catalogSection) => catalogSection.products)
            .find((product) => product.id === nextId && product.id !== activeProductId);

        if (duplicate) {
            window.alert("Товар с таким ID уже существует.");
            return;
        }

        section.products[productIndex] = {
            ...section.products[productIndex],
            id: nextId,
            title: productTitleInput.value.trim() || "Новый товар",
            type: productTypeInput.value.trim() || "Товар",
            state: productStateInput.value,
            statusLabel: productStatusLabelInput.value.trim() || STATUS_OPTIONS[productStateInput.value],
            shortDescription: productShortDescriptionInput.value.trim(),
            fullDescription: productFullDescriptionInput.value.trim(),
            image: productImageInput.value.trim(),
            visualClass: productVisualClassInput.value.trim(),
            fallbackText: productFallbackTextInput.value.trim() || productTitleInput.value.trim() || "PUFF LAB",
            flavors: splitTextarea(productFlavorsInput.value),
            configurations: splitTextarea(productConfigurationsInput.value)
        };

        activeProductId = nextId;
        persist();
        renderAll();
        window.alert("Товар сохранён.");
    });

    productStateInput.addEventListener("change", () => {
        productStatusLabelInput.value = STATUS_OPTIONS[productStateInput.value] || "В наличии";
    });

    addSectionBtn.addEventListener("click", () => {
        const sectionTitle = window.prompt("Название новой категории");
        if (!sectionTitle) {
            return;
        }

        const newSection = createEmptySection(sectionTitle);
        if (catalogData.some((section) => section.id === newSection.id)) {
            newSection.id = `${newSection.id}-${Date.now()}`;
        }

        catalogData.push(newSection);
        activeSectionId = newSection.id;
        activeProductId = null;
        persist();
        renderAll();
    });

    addProductBtn.addEventListener("click", () => {
        const section = getActiveSection();
        if (!section) {
            return;
        }

        const newProduct = createEmptyProduct(section.id);
        section.products.unshift(newProduct);
        activeProductId = newProduct.id;
        persist();
        renderAll();
    });

    deleteSectionBtn.addEventListener("click", () => {
        if (catalogData.length === 1) {
            window.alert("Нельзя удалить последнюю категорию.");
            return;
        }

        if (!window.confirm("Удалить текущую категорию вместе со всеми товарами?")) {
            return;
        }

        catalogData = catalogData.filter((section) => section.id !== activeSectionId);
        activeSectionId = catalogData[0]?.id || null;
        activeProductId = catalogData[0]?.products[0]?.id || null;
        persist();
        renderAll();
    });

    deleteProductBtn.addEventListener("click", () => {
        const section = getActiveSection();
        if (!section || !activeProductId) {
            return;
        }

        if (!window.confirm("Удалить текущий товар?")) {
            return;
        }

        section.products = section.products.filter((product) => product.id !== activeProductId);
        activeProductId = section.products[0]?.id || null;
        persist();
        renderAll();
    });

    passwordForm.addEventListener("submit", (event) => {
        event.preventDefault();

        try {
            setAdminPassword(adminPasswordInput.value);
            adminPasswordInput.value = "";
            window.alert("Пароль обновлён.");
        } catch (error) {
            window.alert(error.message);
        }
    });

    exportBtn.addEventListener("click", () => {
        const blob = new Blob([JSON.stringify(catalogData, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "pufflab-catalog-backup.json";
        link.click();
        URL.revokeObjectURL(url);
    });

    resetBtn.addEventListener("click", () => {
        if (!window.confirm("Сбросить каталог к тестовым данным?")) {
            return;
        }

        catalogData = deepClone(resetCatalogData());
        activeSectionId = catalogData[0]?.id || null;
        activeProductId = catalogData[0]?.products[0]?.id || null;
        saveCatalogData(catalogData);
        renderAll();
    });

    logoutBtn.addEventListener("click", () => {
        logoutAdmin();
        window.location.href = "index.html";
    });

    renderAll();
})();
