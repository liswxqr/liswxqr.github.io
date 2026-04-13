(function () {
    const STORAGE_KEY = "pufflab-catalog";
    const PASSWORD_KEY = "pufflab-admin-password";
    const SESSION_KEY = "pufflab-admin-auth";
    const DEFAULT_PASSWORD = "pufflab2026";
    const STATUS_OPTIONS = {
        "in-stock": "В наличии",
        "few-stock": "Мало",
        "out-stock": "Нет в наличии"
    };

    const deepClone = (value) => JSON.parse(JSON.stringify(value));

    const slugify = (value) => String(value || "")
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9а-яё]+/gi, "-")
        .replace(/^-+|-+$/g, "")
        .replace(/-{2,}/g, "-");

    const ensureArray = (value) => Array.isArray(value)
        ? value.map((item) => String(item || "").trim()).filter(Boolean)
        : [];

    const normalizeProduct = (product, sectionId, index) => {
        const fallbackId = `${sectionId}-product-${index + 1}`;
        const state = STATUS_OPTIONS[product?.state] ? product.state : "in-stock";

        return {
            id: String(product?.id || fallbackId),
            title: String(product?.title || "Новый товар"),
            type: String(product?.type || "Товар"),
            state,
            statusLabel: String(product?.statusLabel || STATUS_OPTIONS[state]),
            shortDescription: String(product?.shortDescription || ""),
            fullDescription: String(product?.fullDescription || product?.shortDescription || ""),
            image: String(product?.image || ""),
            imageClass: String(product?.imageClass || ""),
            visualClass: String(product?.visualClass || ""),
            fallbackText: String(product?.fallbackText || product?.title || "PUFF LAB"),
            flavors: ensureArray(product?.flavors),
            configurations: ensureArray(product?.configurations)
        };
    };

    const normalizeSection = (section, index) => {
        const baseTitle = String(section?.title || `Категория ${index + 1}`);
        const id = String(section?.id || slugify(baseTitle) || `section-${index + 1}`);
        const products = Array.isArray(section?.products)
            ? section.products.map((product, productIndex) => normalizeProduct(product, id, productIndex))
            : [];

        return {
            id,
            kicker: String(section?.kicker || "Каталог"),
            title: baseTitle,
            products
        };
    };

    const normalizeCatalog = (catalog) => Array.isArray(catalog)
        ? catalog.map((section, index) => normalizeSection(section, index))
        : [];

    const loadCatalogData = () => {
        try {
            const raw = window.localStorage.getItem(STORAGE_KEY);
            if (!raw) {
                return deepClone(window.defaultCatalogData || []);
            }

            return normalizeCatalog(JSON.parse(raw));
        } catch (error) {
            console.warn("Не удалось загрузить каталог из localStorage, используется стандартный набор.", error);
            return deepClone(window.defaultCatalogData || []);
        }
    };

    const saveCatalogData = (catalog) => {
        const normalized = normalizeCatalog(catalog);
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
        return normalized;
    };

    const resetCatalogData = () => {
        window.localStorage.removeItem(STORAGE_KEY);
        return deepClone(window.defaultCatalogData || []);
    };

    const getAdminPassword = () => window.localStorage.getItem(PASSWORD_KEY) || DEFAULT_PASSWORD;

    const setAdminPassword = (password) => {
        const trimmed = String(password || "").trim();
        if (!trimmed) {
            throw new Error("Пароль не может быть пустым.");
        }

        window.localStorage.setItem(PASSWORD_KEY, trimmed);
        return trimmed;
    };

    const verifyAdminPassword = (password) => String(password || "") === getAdminPassword();

    const authorizeAdmin = () => window.sessionStorage.setItem(SESSION_KEY, "ok");
    const logoutAdmin = () => window.sessionStorage.removeItem(SESSION_KEY);
    const isAdminAuthorized = () => window.sessionStorage.getItem(SESSION_KEY) === "ok";

    const createEmptyProduct = (sectionId) => ({
        id: `${sectionId}-${Date.now()}`,
        title: "Новый товар",
        type: "Товар",
        state: "in-stock",
        statusLabel: STATUS_OPTIONS["in-stock"],
        shortDescription: "",
        fullDescription: "",
        image: "",
        imageClass: "",
        visualClass: "art-neo",
        fallbackText: "NEW",
        flavors: [],
        configurations: []
    });

    const createEmptySection = (title) => {
        const safeTitle = String(title || "").trim() || "Новая категория";
        return {
            id: slugify(safeTitle) || `section-${Date.now()}`,
            kicker: "Каталог",
            title: safeTitle,
            products: []
        };
    };

    window.catalogStore = {
        STORAGE_KEY,
        PASSWORD_KEY,
        SESSION_KEY,
        DEFAULT_PASSWORD,
        STATUS_OPTIONS,
        slugify,
        deepClone,
        loadCatalogData,
        saveCatalogData,
        resetCatalogData,
        getAdminPassword,
        setAdminPassword,
        verifyAdminPassword,
        authorizeAdmin,
        logoutAdmin,
        isAdminAuthorized,
        createEmptyProduct,
        createEmptySection
    };
})();
