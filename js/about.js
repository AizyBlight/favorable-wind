const boats = [
    {
        name: "J70",
        image: "images/J70.jpg",
        alt: "Спортивная парусная яхта J70",
        description: "Современная спортивная яхта, сочетающая скорость, манёвренность и командную работу. J70 отлично подходит для обучения, тренировок и участия в парусных соревнованиях, позволяя почувствовать динамику настоящего яхтинга."
    },

    {
        name: "Windsurfing",
        image: "images/Windsurf.jpg",
        alt: "Парусная доска для виндсерфинга",
        description: "Виндсёрфинг — это сочетание парусного спорта и свободы движения по воде. Управляя доской с парусом, вы учитесь чувствовать ветер, держать баланс и контролировать скорость. Отличный выбор для тех, кто любит активный отдых и новые ощущения."
    },

    {
        name: "Laser",
        image: "images/Laser.jpg",
        alt: "Олимпийская парусная яхта Laser",
        description: "Лёгкая и манёвренная спортивная яхта для индивидуального управления. Laser требует точности, быстрой реакции и хорошего чувства ветра. Это один из известных классов в парусном спорте, подходящий для развития навыков и участия в соревнованиях."
    }
];

const slider = document.querySelector(".boats__slider");
const boatCard = slider.querySelector(".boat");

const boatImage = boatCard.querySelector(".boat__image");
const boatName = boatCard.querySelector(".boat__name");
const boatDescription = boatCard.querySelector(".boat__description");
const dotsContainer = boatCard.querySelector(".slider__dots");

const fadingElements = [
boatImage,
boatName,
boatDescription
];

const prevButton = slider.querySelector(".slider__arrow--prev");
const nextButton = slider.querySelector(".slider__arrow--next");

let currentBoat = 0;
let isChanging = false;

boats.forEach((boat, index) => {
    const dot = document.createElement("button");

    dot.classList.add("dot");
    dot.type = "button";
    dot.setAttribute("aria-label", `Показать лодку ${index + 1}`);

    if (index === currentBoat) {
        dot.classList.add("dot--active");
        dot.setAttribute("aria-current", "true");
    }

    dot.addEventListener("click", () => {
        showBoat(index);
    });

    dotsContainer.appendChild(dot);
});

function updateDots() {
    const dots = dotsContainer.querySelectorAll(".dot");

    dots.forEach((dot, index) => {
        dot.classList.toggle("dot--active", index === currentBoat);

        if (index === currentBoat) {
            dot.setAttribute("aria-current", "true");
        } else {
            dot.removeAttribute("aria-current");
        }
    });
}

function showBoat(index) {
    if (isChanging || index === currentBoat) return;

    isChanging = true;

    fadingElements.forEach(element => {
        element.classList.add("is-fading");
    });

    setTimeout(() => {
        currentBoat = index;

        const boat = boats[currentBoat];

        boatImage.src = boat.image;
        boatImage.alt = boat.alt;

        boatName.textContent = boat.name;
        boatDescription.textContent = boat.description;

        updateDots();

        fadingElements.forEach(element => {
            element.classList.remove("is-fading");
        });

        setTimeout(() => {
            isChanging = false;
        }, 300);

    }, 300);
}

nextButton.addEventListener("click", () => {
    const nextIndex = (currentBoat + 1) % boats.length;
    showBoat(nextIndex);
});

prevButton.addEventListener("click", () => {
    const prevIndex = (currentBoat - 1 + boats.length) % boats.length;
    showBoat(prevIndex);
});

const teamMembers = [
    {
        name: "Элина Ахметшина",
        image: "images/Elina.png",
        alt: "Элина",
        description: "Кандидат в мастера спорта. Победительница различных всероссийских соревнований. Профессиональная гонщица класса «Лазер». Более 4 лет преподавания."
    },
    {
        name: "Анастасия Сухих",
        image: "images/Nastya.png",
        alt: "Анастасия",
        description: "Мастер спорта. Трехкратная победительница Чемпионата России, победительница и призерша первенств и кубков России. В сборной России с 2022 по 2025 год. Более 3-х лет работы инструктором."
    },
    {
        name: "Андрей Фокин",
        image: "images/Andrey.png",
        alt: "Андрей",
        description: "Мастер спорта. Лучший технический специалист по различным видам яхт. Призер различных всероссийских соревнований. Более 5 лет преподавания."
    },
    {
        name: "Александр Лаптев",
        image: "images/Alexander.png",
        alt: "Александр",
        description: "Мастер спорта. Победитель чемпионата России в 2026. Победитель первенства России в 2025. В сборной России с 2022 по 2026 год. Более 5 лет преподавания."
    },
    {
        name: "Егор Пахмутов",
        image: "images/Egor.png",
        alt: "Егор",
        description: "Кандидат в мастера спорта. Победитель различных регат Российского уровня. Профессиональный гонщик класса «Лазер» и «420». Более 2-х лет работы инструктором."
    }
];

const teamSlider = document.querySelector(".team__slider");
const teamCards = teamSlider.querySelector(".team__cards");
const teamDots = teamSlider.querySelector(".team__dots");

const teamPrev = teamSlider.querySelector(".slider__arrow--prev");
const teamNext = teamSlider.querySelector(".slider__arrow--next");

const teamName = teamSlider.querySelector(".team__description h3");
const teamDescription = teamSlider.querySelector(".team__description p");

let currentMember = 0;
let trackPosition = 0;
let isTeamChanging = false;
let pendingPosition = null;

function getTeamIndex(index) {
    return (index + teamMembers.length) % teamMembers.length;
}

function createTeamCard(index, isClone = false) {
    const member = teamMembers[getTeamIndex(index)];

    const card = document.createElement("article");
    card.classList.add("team__card");

    if (isClone) {
        card.setAttribute("aria-hidden", "true");
    }

    const image = document.createElement("img");
    image.src = member.image;
    image.alt = isClone ? "" : member.alt;

    card.appendChild(image);

    return card;
}

function renderTeamCards() {
    teamCards.innerHTML = "";

    teamCards.appendChild(createTeamCard(-2, true));
    teamCards.appendChild(createTeamCard(-1, true));

    teamMembers.forEach((member, index) => {
        teamCards.appendChild(createTeamCard(index));
    });

    teamCards.appendChild(createTeamCard(0, true));
    teamCards.appendChild(createTeamCard(1, true));
}

function createTeamDots() {
    teamDots.innerHTML = "";

    teamMembers.forEach((member, index) => {
        const dot = document.createElement("button");
        dot.classList.add("dot");
        dot.type = "button";
        dot.setAttribute("aria-label", `Показать участника ${index + 1}`);

        dot.addEventListener("click", () => moveTeam(index));

        teamDots.appendChild(dot);
    });
}

function updateTeamDots() {
    const dots = teamDots.querySelectorAll(".dot");

    dots.forEach((dot, index) => {
        dot.classList.toggle("dot--active", index === currentMember);

        if (index === currentMember) {
            dot.setAttribute("aria-current", "true");
        } else {
            dot.removeAttribute("aria-current");
        }
    });
}

function updateTeamDescription() {
    teamName.textContent = teamMembers[currentMember].name;
    teamDescription.textContent = teamMembers[currentMember].description;
}

function updateTeamActiveCard() {
    const cards = teamCards.querySelectorAll(".team__card");

    cards.forEach((card, index) => {
        card.classList.toggle(
            "team__card--active",
            index === trackPosition + 2
        );
    });
}

function updateTeamTrack(animate = true) {
    const viewport = teamSlider.querySelector(".team__viewport");

    const step = 319 + 32;
    const activeCardIndex = trackPosition + 2;

    const cardCenter = activeCardIndex * step + 375 / 2;
    const viewportCenter = viewport.clientWidth / 2;

    const offset = viewportCenter - cardCenter;

    if (!animate) {
        teamCards.style.transition = "none";
    } else {
        teamCards.style.transition = "transform 0.5s ease";
    }

    teamCards.style.transform = `translateX(${offset}px)`;

    updateTeamActiveCard();

    if (!animate) {
        teamCards.offsetHeight;
        teamCards.style.transition = "transform 0.5s ease";
    }
}

function moveTeam(index) {
    if (isTeamChanging || index === currentMember) return;

    isTeamChanging = true;

    if (index === 0 && currentMember === teamMembers.length - 1) {
        trackPosition = 5;
        currentMember = 0;

        updateTeamDescription();
        updateTeamDots();
        updateTeamTrack(true);

        pendingPosition = 0;
        return;
    }

    if (index === teamMembers.length - 1 && currentMember === 0) {
        trackPosition = -1;
        currentMember = teamMembers.length - 1;

        updateTeamDescription();
        updateTeamDots();
        updateTeamTrack(true);

        pendingPosition = 4;
        return;
    }

    currentMember = index;
    trackPosition = index;

    updateTeamDescription();
    updateTeamDots();
    updateTeamTrack(true);

    pendingPosition = null;
}

teamCards.addEventListener("transitionend", (event) => {
    if (event.propertyName !== "transform") return;

    if (pendingPosition !== null) {
        trackPosition = pendingPosition;
        pendingPosition = null;
        updateTeamTrack(false);
    }

    isTeamChanging = false;
});

teamNext.addEventListener("click", () => {
    moveTeam(getTeamIndex(currentMember + 1));
});

teamPrev.addEventListener("click", () => {
    moveTeam(getTeamIndex(currentMember - 1));
});

renderTeamCards();
createTeamDots();
updateTeamDescription();
updateTeamDots();

trackPosition = 0;
currentMember = 0;

updateTeamTrack(false);

window.addEventListener("resize", () => {
updateTeamTrack(false);
});