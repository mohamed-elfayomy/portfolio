/* =========================
   TYPED JS
========================= */
var typed = new Typed("#typed", {
    strings: [
        "مطور واجهات أمامية",
        "مصمم واجهات مستخدم",
        "مطور مواقع ويب"
    ],
    typeSpeed: 70,
    backSpeed: 40,
    backDelay: 1500,
    loop: true
});

var footerTyped = new Typed("#footer-typed", {
    strings: [
        "مصمم ومطور واجهات",
        "أصنع تجارب ويب احترافية",
        "UI/UX • Front-End Development",
        "الإبداع في التفاصيل"
    ],
    typeSpeed: 55,
    backSpeed: 30,
    backDelay: 1600,
    loop: true
});


/* =========================
   MENU TOGGLES
========================= */
function toggleMenu() {
    const navLinks = document.querySelector("nav ul");
    const body = document.body;

    if (!navLinks) return;

    navLinks.classList.toggle("hide");
    body.classList.toggle("menu-open");
}

function toggleSidebar() {
    const sidebar = document.getElementById("sidebar");
    if (sidebar) sidebar.classList.toggle("open");
}

function toggleContactMenu() {
    const menu = document.getElementById("contactMenu");
    if (menu) menu.classList.toggle("show-menu");
}


/* =========================
   ACTIVE NAV ON SCROLL
========================= */
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
    let current = "";

    document.querySelectorAll("section, div[id]").forEach(section => {
        const top = section.offsetTop;

        if (window.scrollY >= top - 120) {
            current = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});


/* =========================
   REVEAL ON SCROLL
========================= */
const revealElements = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
    revealElements.forEach(el => {
        const top = el.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {
            el.classList.add("active");
        }
    });
});


/* =========================
   LOADER
========================= */
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    if (loader) loader.style.display = "none";
});


/* =========================
   SIDEBAR CLOSE ON CLICK
========================= */
document.querySelectorAll(".sidebar a").forEach(link => {
    link.addEventListener("click", () => {
        document.querySelector(".sidebar")?.classList.remove("open");
    });
});


/* =========================
   SKILLS ANIMATION
========================= */
const skillsSection = document.getElementById("skills");
const skillItems = document.querySelectorAll(".skill");

function resetSkills() {
    skillItems.forEach(skill => {
        const bar = skill.querySelector(".bar span");
        const percent = skill.querySelector(".percent");

        if (bar) bar.style.width = "0%";
        if (percent) percent.textContent = "0%";
    });
}

function animateSkills() {
    skillItems.forEach((skill, i) => {
        const bar = skill.querySelector(".bar span");
        const percent = skill.querySelector(".percent");

        if (!bar) return;

        const target = parseInt(bar.getAttribute("data-width"));

        setTimeout(() => {
            bar.style.width = target + "%";

            if (!percent) return;

            let count = 0;

            const counter = setInterval(() => {
                if (count >= target) {
                    clearInterval(counter);
                } else {
                    count++;
                    percent.textContent = count + "%";
                }
            }, 15);

        }, i * 150);
    });
}

if (skillsSection) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                resetSkills();
                animateSkills();
            } else {
                resetSkills();
            }
        });
    }, { threshold: 0.4 });

    observer.observe(skillsSection);
}


/* =========================
   RADAR CHART (SAFE)
========================= */
window.addEventListener("load", () => {
    const canvas = document.getElementById("radarChart");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    const radarSkills = [
        { name: "HTML", value: 90 },
        { name: "CSS", value: 85 },
        { name: "JS", value: 80 },
        { name: "UI/UX", value: 88 },
        { name: "React", value: 70 }
    ];

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 120;

    function drawRadar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const angleStep = (Math.PI * 2) / radarSkills.length;

    // grid
    for (let r = 20; r <= radius; r += 20) {
        ctx.beginPath();
        for (let i = 0; i < radarSkills.length; i++) {
            const angle = i * angleStep;
            const x = centerX + Math.cos(angle) * r;
            const y = centerY + Math.sin(angle) * r;

            i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle = "rgba(176,38,255,0.2)";
        ctx.stroke();
    }

    // الشكل
    ctx.beginPath();
    radarSkills.forEach((skill, i) => {
        const angle = i * angleStep;
        const valueRadius = (skill.value / 100) * radius;

        const x = centerX + Math.cos(angle) * valueRadius;
        const y = centerY + Math.sin(angle) * valueRadius;

        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });

    ctx.closePath();
    ctx.fillStyle = "rgba(176,38,255,0.25)";
    ctx.strokeStyle = "#b026ff";
    ctx.lineWidth = 2;

    ctx.fill();
    ctx.stroke();

    // =========================
    // النصوص (الأسماء)
    // =========================
    for (let i = 0; i < radarSkills.length; i++) {
        const angle = i * angleStep;
        const textRadius = radius + 30;

        const x = centerX + Math.cos(angle) * textRadius;
        const y = centerY + Math.sin(angle) * textRadius;

        ctx.fillStyle = "#c84bff";
        ctx.font = "14px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.fillText(radarSkills[i].name, x, y);
    }
}

    drawRadar();
}); 
