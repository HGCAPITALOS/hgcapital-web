/* ==========================================
   HG CAPITAL — Script principal
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("header");
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav__link");
  const contactForm = document.getElementById("contact-form");

  // ==========================================
  // Navbar: cambio de estilo al hacer scroll (solo si existe el header)
  // ==========================================
  if (header) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 20) {
        header.classList.add("header--scrolled");
      } else {
        header.classList.remove("header--scrolled");
      }
    });
  }

  // ==========================================
  // Menú móvil (hamburguesa) (solo si existen los elementos)
  // ==========================================
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.contains("open");
      navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", !isOpen);
    });

    // Cerrar menú al hacer clic en un enlace
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ==========================================
  // Resaltar enlace activo según la sección visible
  // ==========================================
  const observerOptions = { threshold: 0.3, rootMargin: "-100px 0% -60% 0%" };
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  }, observerOptions);

  document.querySelectorAll("section[id]").forEach((section) => {
    sectionObserver.observe(section);
  });

  // ==========================================
  // Validación de formulario en tiempo real (solo si existe el formulario)
  // ==========================================
  if (contactForm) {
    const fields = {
    name: { id: "name", errorId: "error-name", required: true },
    email: { id: "email", errorId: "error-email", required: true, type: "email" },
    company: { id: "company", errorId: "error-company", required: false },
    interest: { id: "interest", errorId: "error-interest", required: false },
    message: { id: "message", errorId: "error-message", required: true },
    consent: { id: "consent", errorId: "error-consent", required: true, type: "checkbox" }
  };

  function validateField(key) {
    const field = fields[key];
    const el = document.getElementById(field.id);
    const errorEl = document.getElementById(field.errorId);
    let isValid = true;
    let message = "";

    if (field.type === "checkbox") {
      if (field.required && !el.checked) {
        isValid = false;
        message = "Debes aceptar la política de privacidad.";
      }
    } else if (field.type === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (field.required && !el.value.trim()) {
        isValid = false;
        message = "El correo electrónico es obligatorio.";
      } else if (el.value.trim() && !emailRegex.test(el.value.trim())) {
        isValid = false;
        message = "Ingresa un correo electrónico válido.";
      }
    } else if (el.tagName === "SELECT") {
      if (field.required && !el.value) {
        isValid = false;
        message = "Selecciona una opción.";
      }
    } else {
      if (field.required && !el.value.trim()) {
        isValid = false;
        message = "Este campo es obligatorio.";
      }
    }

    if (isValid) {
      el.classList.remove("error");
      errorEl.style.display = "none";
      errorEl.textContent = "";
    } else {
      el.classList.add("error");
      errorEl.textContent = message;
      errorEl.style.display = "block";
    }

    return isValid;
  }

  // Validar en tiempo real al salir de cada campo
  Object.keys(fields).forEach((key) => {
    const el = document.getElementById(fields[key].id);
    el.addEventListener("blur", () => validateField(key));
    el.addEventListener("input", () => {
      if (el.classList.contains("error")) validateField(key);
    });
  });

  // ==========================================
  // Envío de formulario
  // ==========================================
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Validar todos los campos
    let allValid = true;
    Object.keys(fields).forEach((key) => {
      if (!validateField(key)) allValid = false;
    });

    if (!allValid) return;

    const btn = contactForm.querySelector('button[type="submit"]');
    const btnText = btn.querySelector(".btn-text");
    const btnLoading = btn.querySelector(".btn-loading");
    const successMsg = document.getElementById("form-success");
    const errorGeneral = document.getElementById("form-error-general");
    const errorGeneralText = document.getElementById("error-general-text");

    // Estado de carga
    btn.disabled = true;
    btnText.style.display = "none";
    btnLoading.style.display = "inline";

    try {
      // OPCIÓN 1: Enviar con Formspree (servicio gratuito para formularios estáticos)
      // 1. Crea una cuenta en https://formspree.io
      // 2. Crea un nuevo formulario y obtén tu URL (ej: https://formspree.io/f/tu-id)
      // 3. Reemplaza la URL de abajo con la tuya
      const formspreeUrl = "https://formspree.io/f/TU_ID_DE_FORMSPREE"; // <-- CAMBIA ESTO

      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData.entries());

      // Comentado: descomenta para usar Formspree real
      /*
      const response = await fetch(formspreeUrl, {
        method: "POST",
        body: JSON.stringify(data),
        headers: { "Accept": "application/json" }
      });

      if (response.ok) {
        showSuccess();
      } else {
        throw new Error("Error al enviar");
      }
      */

      // OPCIÓN 2: Simulación (para desarrollo sin backend)
      // En producción, reemplaza con el fetch de Formspree o tu propio backend
      await new Promise((resolve) => setTimeout(resolve, 2000));
      showSuccess();

    } catch (err) {
      errorGeneralText.textContent = "No se pudo enviar el mensaje. Inténtalo de nuevo o escribe directamente a cesar@hgcgroup.es";
      errorGeneral.style.display = "block";
    } finally {
      btn.disabled = false;
      btnText.style.display = "inline";
      btnLoading.style.display = "none";
    }
  });

  function showSuccess() {
    const successMsg = document.getElementById("form-success");
    const errorGeneral = document.getElementById("form-error-general");
    // El mensaje de éxito está dentro del <form>, por eso se ocultan solo
    // los campos y el botón (ocultar el form completo taparía el mensaje)
    Array.from(contactForm.children).forEach((child) => {
      if (child !== successMsg && child !== errorGeneral) {
        child.style.display = "none";
      }
    });
    errorGeneral.style.display = "none";
    successMsg.style.display = "block";
  }

  window.resetForm = function () {
    const successMsg = document.getElementById("form-success");
    contactForm.reset();
    Array.from(contactForm.children).forEach((child) => {
      if (child !== successMsg) {
        child.style.display = "";
      }
    });
    successMsg.style.display = "none";
    Object.values(fields).forEach((f) => {
      const el = document.getElementById(f.id);
      if (el) el.classList.remove("error");
      const errorEl = document.getElementById(f.errorId);
      if (errorEl) {
        errorEl.style.display = "none";
        errorEl.textContent = "";
      }
    });
  };

  window.hideGeneralError = function () {
    document.getElementById("form-error-general").style.display = "none";
  };
  }

  // ==========================================
  // Filtro de pestañas de capturas
  // ==========================================
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabItems = document.querySelectorAll(".tab-item");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.getAttribute("data-tab");

      tabBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      tabItems.forEach((item) => {
        item.classList.remove("visible");
        if (tab === "todos" || item.getAttribute("data-module") === tab) {
          item.classList.add("visible");
        }
      });
    });
  });

  // Aplicar estado inicial: mostrar todos los items (pestaña "todos" activa por defecto)
  tabItems.forEach((item) => {
    item.classList.add("visible");
  });

  // ==========================================
  // Animación suave al hacer clic en anclas
  // ==========================================
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // ==========================================
  // Área de Clientes - Autenticación y Dashboard
  // ==========================================

  // Verificar si hay sesión activa al cargar (solo si existe el área de clientes)
  if (document.getElementById("client-landing") && document.getElementById("client-dashboard")) {
    const savedSession = localStorage.getItem("hg_client_session");
    if (savedSession) {
      const session = JSON.parse(savedSession);
      const now = new Date().getTime();
      if (now - session.timestamp < 24 * 60 * 60 * 1000) { // 24 horas
        showClientDashboard(session.name);
      }
    }
  }

  function openAuth() {
    document.getElementById("auth-modal").style.display = "flex";
  }

  function closeAuth() {
    document.getElementById("auth-modal").style.display = "none";
  }

  function switchAuthTab(tab) {
    document.querySelectorAll(".auth-tab").forEach((t) => t.classList.remove("active"));
    document.querySelectorAll(".auth-form").forEach((f) => (f.style.display = "none"));

    document.querySelector(`.auth-tab[onclick="switchAuthTab('${tab}')"]`).classList.add("active");
    document.getElementById(`auth-${tab}`).style.display = "block";
  }

  function handleLogin() {
    const email = document.getElementById("login-email").value;
    const password = document.getElementById("login-password").value;

    if (!email || !password) {
      alert("Por favor completa todos los campos.");
      return;
    }

    // Simulación de login (en producción sería una llamada al backend)
    const name = email.split("@")[0].replace(/[._]/g, " ");
    const session = { name, email, timestamp: new Date().getTime() };
    localStorage.setItem("hg_client_session", JSON.stringify(session));

    showClientDashboard(name);
    closeAuth();
  }

  function handleRegister() {
    const name = document.getElementById("reg-name").value;
    const email = document.getElementById("reg-email").value;
    const password = document.getElementById("reg-password").value;

    if (!name || !email || !password) {
      alert("Por favor completa todos los campos.");
      return;
    }

    // Simulación de registro
    const session = { name, email, timestamp: new Date().getTime() };
    localStorage.setItem("hg_client_session", JSON.stringify(session));

    showClientDashboard(name);
    closeAuth();
  }

  function showClientDashboard(name) {
    document.getElementById("client-landing").style.display = "none";
    document.getElementById("client-dashboard").style.display = "block";
    document.getElementById("client-name").textContent = name;
  }

  function logoutClient() {
    localStorage.removeItem("hg_client_session");
    document.getElementById("client-dashboard").style.display = "none";
    document.getElementById("client-landing").style.display = "block";
    document.getElementById("login-email").value = "";
    document.getElementById("login-password").value = "";
    alert("Sesión cerrada correctamente.");
  }

  // ==========================================
  // Calculadora de Inversión
  // ==========================================

  function formatMoney(value) {
    return new Intl.NumberFormat("es-ES", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  }

  function formatPercent(value) {
    return new Intl.NumberFormat("es-ES", {
      style: "percent",
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    }).format(value / 100);
  }

  function calculateIRR(cashFlows, guess = 0.1) {
    // Método de Newton-Raphson para calcular TIR
    let rate = guess;
    for (let i = 0; i < 100; i++) {
      let npv = 0;
      let dnpv = 0;
      for (let j = 0; j < cashFlows.length; j++) {
        npv += cashFlows[j] / Math.pow(1 + rate, j);
        dnpv += (-j * cashFlows[j]) / Math.pow(1 + rate, j + 1);
      }
      const step = npv / dnpv;
      rate -= step;
      if (Math.abs(step) < 1e-10) break;
    }
    return rate * 100;
  }

  function calculateInvestment() {
    const capital = parseFloat(document.getElementById("calc-capital").value) || 0;
    const yieldPct = parseFloat(document.getElementById("calc-yield").value) || 0;
    const years = parseInt(document.getElementById("calc-years").value) || 1;
    const contribution = parseFloat(document.getElementById("calc-contribution").value) || 0;
    const taxPct = parseFloat(document.getElementById("calc-tax").value) || 0;

    if (capital <= 0 || years <= 0) {
      alert("Por favor ingresa valores válidos para capital y años.");
      return;
    }

    const assetType = document.getElementById("calc-asset-type").value;

    // Ajustes por tipo de activo (factores de riesgo orientativos)
    let riskFactor = 1.0;
    if (assetType === "creditos") riskFactor = 0.95;
    if (assetType === "venture") riskFactor = 0.85;

    const annualYield = (yieldPct / 100) * riskFactor;
    const monthlyYield = annualYield / 12;
    const months = years * 12;

    // Calcular valor final con aportaciones adicionales
    let currentValue = capital;
    const yearlyValues = [currentValue];
    const cashFlows = [-capital];

    for (let year = 1; year <= years; year++) {
      // Crecimiento anual compuesto
      currentValue = currentValue * (1 + annualYield) + contribution;
      yearlyValues.push(currentValue);
      cashFlows.push(contribution > 0 ? contribution : 0);
    }

    // Último flujo de caja incluye el valor final
    cashFlows[cashFlows.length - 1] += currentValue;

    const finalValue = currentValue;
    const totalInvested = capital + contribution * years;
    const grossGain = finalValue - totalInvested;
    const taxOnGain = grossGain > 0 ? grossGain * (taxPct / 100) : 0;
    const netGain = grossGain - taxOnGain;
    const afterTaxValue = finalValue - taxOnGain;
    const roi = (netGain / totalInvested) * 100;
    const irr = calculateIRR(cashFlows);
    const payback = grossGain > 0 ? totalInvested / (grossGain / years) : years;

    // Mostrar resultados
    document.getElementById("calc-empty").style.display = "none";
    document.getElementById("calc-results-panel").style.display = "block";

    document.getElementById("calc-final-value").textContent = formatMoney(afterTaxValue);
    document.getElementById("calc-net-gain").textContent = formatMoney(netGain);
    document.getElementById("calc-roi").textContent = formatPercent(roi);
    document.getElementById("calc-irr").textContent = formatPercent(irr);
    document.getElementById("calc-payback").textContent = payback.toFixed(1) + " años";
    document.getElementById("calc-after-tax").textContent = formatMoney(afterTaxValue);

    // Generar gráfico de barras
    const container = document.getElementById("calc-chart-container");
    container.innerHTML = "";

    const maxValue = Math.max(...yearlyValues);
    yearlyValues.forEach((value, index) => {
      const bar = document.createElement("div");
      bar.className = "calc__chart-bar";
      const height = (value / maxValue) * 100;
      bar.style.height = height + "%";
      bar.setAttribute("data-label", formatMoney(value));
      bar.setAttribute("title", `Año ${index}: ${formatMoney(value)}`);
      container.appendChild(bar);
    });

    // Scroll suave a los resultados
    document.getElementById("calc-results-panel").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // ==========================================
  // Multidioma ES/EN
  // ==========================================

  const translations = {
    es: {
      // Nav
      "nav-inicio": "Inicio",
      "nav-plataforma": "Plataforma OS",
      "nav-servicios": "Servicios",
      "nav-operaciones": "Operaciones",
      "nav-sociedades": "Sociedades",
      "nav-sistema": "Capturas",
      "nav-hg-ai": "HG AI",
      "nav-faq": "Preguntas",
      "nav-clientes": "Clientes",
      "nav-calculadora": "Calculadora",
      "nav-blog": "Blog",
      "nav-casos-exito": "Casos de éxito",
      "nav-contacto": "Contacto",
      "nav-whatsapp": "💬 WhatsApp",
      // Hero
      "hero-badge": "Grupo Hormigos Gallardo · Marca corporativa propuesta",
      "hero-title-part1": "Gestión de capital e ",
      "hero-title-green": "inversión privada",
      "hero-title-part2": " con rigor institucional.",
      "hero-subtitle": "HG CAPITAL reúne la información del grupo, sus documentos y la gestión de operaciones sobre una base compartida. Plataforma operativa para administrar inversiones, due diligence, análisis de inversión y control de cartera con trazabilidad completa.",
      "hero-btn1": "Conoce la plataforma",
      "hero-btn2": "Hablar con el equipo",
      // Footer
      "footer-text": "HG CAPITAL — Marca corporativa propuesta del Grupo Hormigos Gallardo. Todos los derechos reservados.",
      "footer-disclaimer": "HG CAPITAL es una marca propuesta; no es una persona jurídica ni sustituye a la sociedad emisora o contratante. Esta web tiene fines informativos y no constituye una recomendación de inversión. El capital invertido está sujeto a riesgos. Los datos mostrados son ilustrativos salvo que se indique lo contrario."
    },
    en: {
      // Nav
      "nav-inicio": "Home",
      "nav-plataforma": "OS Platform",
      "nav-servicios": "Services",
      "nav-operaciones": "Operations",
      "nav-sociedades": "Companies",
      "nav-sistema": "Screenshots",
      "nav-hg-ai": "HG AI",
      "nav-faq": "FAQ",
      "nav-clientes": "Clients",
      "nav-calculadora": "Calculator",
      "nav-blog": "Blog",
      "nav-casos-exito": "Success Stories",
      "nav-contacto": "Contact",
      "nav-whatsapp": "💬 WhatsApp",
      // Hero
      "hero-badge": "Grupo Hormigos Gallardo · Proposed Corporate Brand",
      "hero-title-part1": "Capital management and ",
      "hero-title-green": "private investment",
      "hero-title-part2": " with institutional rigor.",
      "hero-subtitle": "HG CAPITAL brings together group information, its documents and operational management on a shared basis. Operational platform to manage investments, due diligence, investment analysis and portfolio control with complete traceability.",
      "hero-btn1": "Know the platform",
      "hero-btn2": "Talk to the team",
      // Footer
      "footer-text": "HG CAPITAL — Proposed Corporate Brand of Grupo Hormigos Gallardo. All rights reserved.",
      "footer-disclaimer": "HG CAPITAL is a proposed brand; it is not a legal entity nor replaces the issuing or contracting company. This website is for informational purposes and does not constitute investment advice. Invested capital is subject to risks. Data shown is illustrative unless otherwise indicated."
    }
  };

  function switchLang(lang) {
    // Actualizar botones activos
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });

    // Traducir elementos con data-i18n
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (translations[lang] && translations[lang][key]) {
        el.textContent = translations[lang][key];
      }
    });

    // Guardar preferencia
    localStorage.setItem("hg_lang", lang);
  }

  // Cargar idioma guardado
  const savedLang = localStorage.getItem("hg_lang") || "es";
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === savedLang);
  });
  // Aplicar traducciones iniciales
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations[savedLang] && translations[savedLang][key]) {
      el.textContent = translations[savedLang][key];
    }
  });

  // ==========================================
  // Mapa Interactivo de Operaciones
  // ==========================================

  const mapMarkers = document.querySelectorAll(".map__marker");
  const mapInfoEmpty = document.getElementById("map-info__empty");
  const mapInfoContent = document.getElementById("map-info__content");
  const mapInfoName = document.getElementById("map-info-name");
  const mapInfoType = document.getElementById("map-info-type");
  const mapInfoStatus = document.getElementById("map-info-status");
  const mapInfoValue = document.getElementById("map-info-value");

  const statusLabels = {
    es: { activa: "Activa", dd: "Due Diligence", pendiente: "Pendiente", todos: "Todos" },
    en: { activa: "Active", dd: "Due Diligence", pendiente: "Pending", todos: "All" }
  };

  const typeLabels = {
    es: { inmobiliario: "Inmobiliario", creditos: "Créditos", energia: "Energía", todos: "Todos" },
    en: { inmobiliario: "Real Estate", creditos: "Credits", energia: "Energy", todos: "All" }
  };

  mapMarkers.forEach((marker) => {
    marker.addEventListener("click", () => {
      const name = marker.getAttribute("data-name");
      const type = marker.getAttribute("data-type");
      const status = marker.getAttribute("data-status");
      const value = marker.getAttribute("data-value");
      const lang = localStorage.getItem("hg_lang") || "es";

      mapInfoName.textContent = name;
      mapInfoType.textContent = typeLabels[lang][type] || type;
      mapInfoStatus.textContent = statusLabels[lang][status] || status;
      mapInfoValue.textContent = value;

      mapInfoEmpty.style.display = "none";
      mapInfoContent.style.display = "block";
    });
  });

  // Filtros del mapa (el tipo e estado se combinan entre sí)
  const filterBtns = document.querySelectorAll(".map__filter-btn");

  function applyMapFilters() {
    const typeBtn = document.querySelector('.map__filter-buttons .map__filter-btn[data-filter].active');
    const statusBtn = document.querySelector('.map__filter-buttons .map__filter-btn[data-status].active');
    const filterType = typeBtn ? typeBtn.getAttribute("data-filter") : "todos";
    const filterStatus = statusBtn ? statusBtn.getAttribute("data-status") : "todos";

    mapMarkers.forEach((marker) => {
      const markerType = marker.getAttribute("data-type");
      const markerStatus = marker.getAttribute("data-status");

      let show = true;
      if (filterType !== "todos" && markerType !== filterType) show = false;
      if (filterStatus !== "todos" && markerStatus !== filterStatus) show = false;

      marker.style.display = show ? "flex" : "none";
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const group = btn.closest(".map__filter-buttons");
      group.querySelectorAll(".map__filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      applyMapFilters();
    });
  });

  // ==========================================
  // Modal interactivo de capturas (lightbox)
  // Al hacer clic en una captura de la sección
  // #sistema se abre en grande y se puede navegar
  // entre todas con flechas, botones o teclado.
  // ==========================================

  const screenshots = Array.from(document.querySelectorAll(".screenshot"));
  const screenshotModal = document.getElementById("screenshot-modal");
  const screenshotModalImg = document.getElementById("screenshot-modal-img");
  const screenshotModalCaption = document.getElementById("screenshot-modal-caption");
  const screenshotModalCounter = document.getElementById("screenshot-modal-counter");
  let currentScreenshotIndex = 0;

  // El visor siempre carga la captura original en alta resolución (img/hd/…).
  // La rejilla sigue usando la miniatura ligera de img/ para no penalizar
  // la carga inicial; si una figura no tuviera data-full se usa su src.
  function getFullResolutionSrc(img) {
    return img.getAttribute("data-full") || img.getAttribute("src");
  }

  function updateScreenshotModal() {
    const figure = screenshots[currentScreenshotIndex];
    const img = figure.querySelector("img");
    const caption = figure.querySelector("figcaption");
    screenshotModalImg.src = getFullResolutionSrc(img);
    screenshotModalImg.alt = img.getAttribute("alt") || "";
    screenshotModalCaption.textContent = caption ? caption.textContent : "";
    screenshotModalCounter.textContent =
      (currentScreenshotIndex + 1) + " / " + screenshots.length;
    preloadAdjacentScreenshots();
  }

  function preloadAdjacentScreenshots() {
    [-1, 1].forEach((offset) => {
      const idx = (currentScreenshotIndex + offset + screenshots.length) % screenshots.length;
      const neighbor = screenshots[idx].querySelector("img");
      if (neighbor) {
        const preloader = new Image();
        preloader.src = getFullResolutionSrc(neighbor);
      }
    });
  }

  function openScreenshotModal(index) {
    currentScreenshotIndex = index;
    updateScreenshotModal();
    screenshotModal.style.display = "flex";
    document.body.style.overflow = "hidden";
    document.getElementById("screenshot-modal-close").focus();
  }

  function closeScreenshotModal() {
    screenshotModal.style.display = "none";
    document.body.style.overflow = "";
  }

  function showScreenshot(offset) {
    const total = screenshots.length;
    currentScreenshotIndex = (currentScreenshotIndex + offset + total) % total;
    updateScreenshotModal();
  }

  screenshots.forEach((figure, index) => {
    figure.setAttribute("tabindex", "0");
    figure.setAttribute("role", "button");
    figure.setAttribute("aria-label", "Ampliar captura: " +
      (figure.querySelector("figcaption") ? figure.querySelector("figcaption").textContent : ""));
    figure.addEventListener("click", () => openScreenshotModal(index));
    figure.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openScreenshotModal(index);
      }
    });
  });

  document.getElementById("screenshot-modal-close").addEventListener("click", closeScreenshotModal);
  document.getElementById("screenshot-modal-overlay").addEventListener("click", closeScreenshotModal);
  document.getElementById("screenshot-modal-prev").addEventListener("click", () => showScreenshot(-1));
  document.getElementById("screenshot-modal-next").addEventListener("click", () => showScreenshot(1));

  document.addEventListener("keydown", (e) => {
    if (screenshotModal.style.display !== "flex") return;
    if (e.key === "Escape") {
      closeScreenshotModal();
    } else if (e.key === "ArrowLeft") {
      showScreenshot(-1);
    } else if (e.key === "ArrowRight") {
      showScreenshot(1);
    }
  });

  // ==========================================
  // Lightbox - descargar captura HD y compartir por WhatsApp
  // ==========================================
  const btnDownload = document.getElementById("screenshot-modal-download");
  const btnShare = document.getElementById("screenshot-modal-share");

  if (btnDownload) {
    btnDownload.addEventListener("click", () => {
      const src = screenshotModalImg.getAttribute("src");
      const alt = screenshotModalImg.getAttribute("alt") || "captura";
      const a = document.createElement("a");
      a.href = src;
      a.download = `${alt.replace(/\s+/g, "_")}_HD.webp`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    });
  }

  if (btnShare) {
    btnShare.addEventListener("click", () => {
      const caption = screenshotModalCaption ? screenshotModalCaption.textContent : "";
      const src = screenshotModalImg.getAttribute("src") || "";
      const texto = `HG CAPITAL OS - ${caption}\n${window.location.origin}/img/${src.split("/").pop()}`;
      const url = `https://wa.me/?text=${encodeURIComponent(texto)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  // ==========================================
  // Animaciones al scroll (fade-up al entrar al viewport)
  // ==========================================
  const revealObserverOptions = { threshold: 0.12, rootMargin: "0px 0px -60px 0px" };
  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-in");
        scrollObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll(".section__title, .section__desc, .platform__item, .screenshot, .pricing__card, .testimonial__card, .download__card, .contact__form, .contact__info, .case__card, .count-up").forEach((el) => {
    el.classList.add("reveal");
    scrollObserver.observe(el);
  });

  // Contador animado para .count-up
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = +el.getAttribute("data-target");
        let current = 0;
        const duration = 1200;
        const stepTime = duration / Math.ceil(target / 12);
        const timer = setInterval(() => {
          current += 1;
          el.textContent = current;
          if (current >= target) {
            el.textContent = target;
            clearInterval(timer);
          }
        }, stepTime);
        countObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll(".count-up").forEach((el) => countObserver.observe(el));

  // ==========================================
  // Modal: Agendar demostración (calendario de citas)
  // ==========================================
  const btnAgendarDemo = document.getElementById("btn-agendar-demo");
  const modalAgendar = document.getElementById("modal-agendar");
  const modalAgendarOverlay = document.getElementById("modal-agendar-overlay");
  const modalAgendarClose = document.getElementById("modal-agendar-close");
  const formAgendar = document.getElementById("form-agendar");

  function abrirModalAgendar() {
    if (modalAgendar) {
      modalAgendar.style.display = "flex";
      document.body.style.overflow = "hidden";
      if (modalAgendarClose) modalAgendarClose.focus();
    }
  }

  function cerrarModalAgendar() {
    if (modalAgendar) {
      modalAgendar.style.display = "none";
      document.body.style.overflow = "";
    }
  }

  if (btnAgendarDemo) {
    btnAgendarDemo.addEventListener("click", abrirModalAgendar);
  }
  if (modalAgendarClose) {
    modalAgendarClose.addEventListener("click", cerrarModalAgendar);
  }
  if (modalAgendarOverlay) {
    modalAgendarOverlay.addEventListener("click", cerrarModalAgendar);
  }

  document.addEventListener("keydown", (e) => {
    if (modalAgendar && modalAgendar.style.display === "flex" && e.key === "Escape") {
      cerrarModalAgendar();
    }
  });

  if (formAgendar) {
    const agendarFields = {
      nombre: { id: "agendar-nombre", errorId: "error-agendar-nombre", required: true },
      email: { id: "agendar-email", errorId: "error-agendar-email", required: true, type: "email" },
      empresa: { id: "agendar-empresa", errorId: "error-agendar-empresa", required: false },
      fecha: { id: "agendar-fecha", errorId: "error-agendar-fecha", required: true },
      hora: { id: "agendar-hora", errorId: "error-agendar-hora", required: true },
      consent: { id: "agendar-consent", errorId: "error-agendar-consent", required: true, type: "checkbox" }
    };

    function validarAgendar(key) {
      const field = agendarFields[key];
      const el = document.getElementById(field.id);
      const errorEl = document.getElementById(field.errorId);
      let isValid = true;
      let mensaje = "";

      if (field.type === "checkbox") {
        if (field.required && !el.checked) {
          isValid = false;
          mensaje = "Debes aceptar la política de privacidad.";
        }
      } else if (field.type === "email") {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (field.required && !el.value.trim()) {
          isValid = false;
          mensaje = "El correo es obligatorio.";
        } else if (el.value.trim() && !re.test(el.value.trim())) {
          isValid = false;
          mensaje = "Ingresa un correo válido.";
        }
      } else {
        if (field.required && !el.value.trim()) {
          isValid = false;
          mensaje = "Este campo es obligatorio.";
        }
      }

      if (errorEl) {
        if (isValid) {
          el.classList.remove("error");
          errorEl.style.display = "none";
          errorEl.textContent = "";
        } else {
          el.classList.add("error");
          errorEl.textContent = mensaje;
          errorEl.style.display = "block";
        }
      }
      return isValid;
    }

    Object.keys(agendarFields).forEach((key) => {
      const el = document.getElementById(agendarFields[key].id);
      el.addEventListener("blur", () => validarAgendar(key));
      el.addEventListener("input", () => {
        if (el.classList.contains("error")) validarAgendar(key);
      });
    });

    formAgendar.addEventListener("submit", async (e) => {
      e.preventDefault();
      let todoValido = true;
      Object.keys(agendarFields).forEach((key) => {
        if (!validarAgendar(key)) todoValido = false;
      });
      if (!todoValido) return;

      const btn = document.getElementById("btn-agendar-enviar");
      const btnText = btn.querySelector(".btn-text");
      const btnLoading = btn.querySelector(".btn-loading");
      btn.disabled = true;
      btnText.style.display = "none";
      btnLoading.style.display = "inline";

      // Simulación de envío (reemplazar por webhook/email real en producción)
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const success = document.getElementById("form-agendar-success");
      Array.from(formAgendar.children).forEach((child) => {
        if (child !== success) child.style.display = "none";
      });
      success.style.display = "block";
      btn.disabled = false;
      btnText.style.display = "inline";
      btnLoading.style.display = "none";
    });
  }

  // Exponer globalmente para el onclick del HTML
  window.cerrarModalAgendar = cerrarModalAgendar;

  // ==========================================
  // Exponer en el ámbito global las funciones
  // llamadas desde los atributos onclick del HTML
  // ==========================================
  window.switchLang = switchLang;
  window.openAuth = openAuth;
  window.closeAuth = closeAuth;
  window.switchAuthTab = switchAuthTab;
  window.handleLogin = handleLogin;
  window.handleRegister = handleRegister;
  window.logoutClient = logoutClient;
  window.calculateInvestment = calculateInvestment;
});