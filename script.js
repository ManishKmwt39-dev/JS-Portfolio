
document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId) {
            document.querySelector(targetId)?.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});



const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (scrollY >= sectionTop) {
            current = section.getAttribute("class");
        }
    });

    navLinks.forEach(a => {
        a.classList.remove("active");
        if (a.textContent.toLowerCase().includes(current?.split('-')[0])) {
            a.classList.add("active");
        }
    });
});


const revealElements = document.querySelectorAll(
    ".skill-card, .project-card, .timeline-item, .stat-card"
);

const revealOnScroll = () => {
    revealElements.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            el.classList.add("show");
        }
    });
};

window.addEventListener("scroll", revealOnScroll);


const counters = document.querySelectorAll(".stat-card h2");

counters.forEach(counter => {
    let start = 0;
    const end = parseInt(counter.innerText);
    const speed = 50;

    const updateCounter = () => {
        start += Math.ceil(end / speed);
        if (start < end) {
            counter.innerText = start + "+";
            setTimeout(updateCounter, 40);
        } else {
            counter.innerText = end + "+";
        }
    };

    updateCounter();
});


const cvBtn = document.querySelector(".cv-btn");

if (cvBtn) {
    cvBtn.addEventListener("click", () => {
        cvBtn.innerText = "Downloading...";
        setTimeout(() => {
            cvBtn.innerText = "Download CV";
        }, 2000);
    });
}
