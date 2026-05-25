const header = document.querySelector("[data-header]");
const menuButton = document.querySelector("[data-menu-button]");
const navLinks = document.querySelectorAll(".main-nav a");
const serviceButtons = document.querySelectorAll("[data-service]");
const servicePanel = document.querySelector("[data-service-panel]");
const filterButtons = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll("[data-category]");
const calc = document.querySelector("[data-calc]");
const areaInput = document.querySelector("[data-area]");
const areaOutput = document.querySelector("[data-area-output]");
const systemInput = document.querySelector("[data-system]");
const priceOutput = document.querySelector("[data-price]");
const leadForm = document.querySelector("[data-form]");
const toast = document.querySelector("[data-toast]");

const services = {
  vent: {
    title: "Вентилируемые фасады",
    image:
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1100&q=80",
    alt: "Современный фасад здания с металлической облицовкой",
    text:
      "Керамогранит, композит, HPL-панели, металлокассеты и фиброцемент на сертифицированной подсистеме с теплотехническим расчетом.",
    points: ["Обследование и обмеры", "Раскладка панелей и узлы примыканий", "Поставка материалов и монтаж"],
  },
  wet: {
    title: "Мокрые фасады",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1100&q=80",
    alt: "Светлый фасад малоэтажного здания",
    text:
      "Системы утепления с декоративной штукатуркой для жилых, административных и частных объектов с подбором фактуры и цвета.",
    points: ["Теплотехнический расчет", "Армирующий слой и штукатурка", "Окраска и финишная защита"],
  },
  glass: {
    title: "Светопрозрачные конструкции",
    image:
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1100&q=80",
    alt: "Стеклянный фасад высотного здания",
    text:
      "Витражи, входные группы, алюминиевые системы и стоечно-ригельное остекление для объектов с высокими требованиями к свету.",
    points: ["Расчет ветровых нагрузок", "Профильные системы и стеклопакеты", "Монтаж и герметизация узлов"],
  },
  metal: {
    title: "Металл и архитектурный декор",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=80",
    alt: "Современное здание с металлическими декоративными элементами",
    text:
      "Металлокассеты, ламели, парапеты, откосы и декоративные элементы для аккуратной геометрии фасада.",
    points: ["Проработка нестандартных узлов", "Собственное изготовление элементов", "Монтаж с защитой примыканий"],
  },
};

const formatCurrency = (value) =>
  new Intl.NumberFormat("ru-RU", {
    maximumFractionDigits: 2,
    minimumFractionDigits: value >= 10_000_000 ? 1 : 2,
  }).format(value / 1_000_000);

const updateHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
};

const renderService = (key) => {
  const service = services[key];
  servicePanel.innerHTML = `
    <img src="${service.image}" alt="${service.alt}" />
    <div>
      <h3>${service.title}</h3>
      <p>${service.text}</p>
      <ul>${service.points.map((point) => `<li>${point}</li>`).join("")}</ul>
    </div>
  `;
};

const updateCalc = () => {
  const area = Number(areaInput.value);
  const rate = Number(systemInput.value);
  const price = area * rate;
  areaOutput.value = `${area.toLocaleString("ru-RU")} м²`;
  priceOutput.textContent = `от ${formatCurrency(price)} млн ₽`;
};

const showToast = (message) => {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.setTimeout(() => toast.classList.remove("is-visible"), 3600);
};

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

menuButton.addEventListener("click", () => {
  document.body.classList.toggle("menu-open");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => document.body.classList.remove("menu-open"));
});

serviceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    serviceButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    renderService(button.dataset.service);
  });
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");

    projectCards.forEach((card) => {
      const shouldShow = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

calc.addEventListener("input", updateCalc);
updateCalc();

leadForm.addEventListener("submit", (event) => {
  event.preventDefault();
  leadForm.reset();
  showToast("Заявка отправлена. Инженер свяжется с вами в ближайшее время.");
});
