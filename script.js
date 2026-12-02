
// =====================================================
// NANDINI RAJPOOT - PORTFOLIO CONFIGURATION
// EDIT YOUR PERSONAL DETAILS HERE
// =====================================================

const PORTFOLIO_CONFIG = {

    // PERSONAL DETAILS
    name: "Nandini Rajpoot",

    // Photograph: Keep nandini.webp in the project folder.
    profileImage: "nandini.webp",

    // Add your actual resume filename.
    resumePath: "resume.pdf",

    // EDUCATION
    college: "Add Your College Name",
    graduationYear: "2028",

    // SOCIAL PROFILES
    github: "",
    linkedin: "",
    email: "",

    // PROJECT DETAILS
    projects: [

        {
            name: "Calculator App",

            description:
                "A modern calculator application featuring arithmetic operations and a clean, user-friendly interface.",

            technologies: ["HTML", "CSS", "JavaScript"],

            image:
                "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=800&auto=format&fit=crop&q=80",

            liveDemo: "",
            githubRepo: ""
        },

        {
            name: "Tic Tac Toe Game",

            description:
                "An interactive two-player Tic Tac Toe game with an engaging interface and game logic.",

            technologies: ["HTML", "CSS", "JavaScript"],

            image:
                "https://images.unsplash.com/photo-1611996575749-79a3a250f948?w=800&auto=format&fit=crop&q=80",

            liveDemo: "",
            githubRepo: ""
        },

        {
            name: "ID Card Generator",

            description:
                "A personalized ID card generator that creates ID cards using entered information and uploaded photographs.",

            technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],

            image:
                "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&auto=format&fit=crop&q=80",

            liveDemo: "",
            githubRepo: ""
        },

        {
            name: "Quiz Game",

            description:
                "An interactive quiz application where users can answer questions and test their knowledge.",

            technologies: ["HTML", "CSS", "JavaScript"],

            image:
                "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=800&auto=format&fit=crop&q=80",

            liveDemo: "",
            githubRepo: ""
        },

        {
            name: "Cafe Website",

            description:
                "A colourful and attractive bakery and cafe website with an engaging and welcoming user interface.",

            technologies: ["HTML", "CSS", "JavaScript"],

            image:
                "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&auto=format&fit=crop&q=80",

            liveDemo: "",
            githubRepo: ""
        }

    ]

};


// =====================================================
// HELPER FUNCTIONS
// =====================================================

// Check whether a URL is a valid HTTP/HTTPS URL.

function isValidWebURL(value) {

    if (!value || typeof value !== "string") {
        return false;
    }

    try {

        const url = new URL(value);

        return (
            url.protocol === "https:" ||
            url.protocol === "http:"
        );

    } catch {
        return false;
    }
}


// Add a link only if a valid URL is provided.

function configureLink(elementId, url) {

    const element = document.getElementById(elementId);

    if (!element) return;

    if (isValidWebURL(url)) {

        element.href = url;
        element.classList.remove("link-disabled");

    } else {

        element.removeAttribute("href");
        element.style.display = "none";

    }

}


// =====================================================
// PROFILE IMAGE
// =====================================================

const profileImage = document.getElementById("profileImage");

if (profileImage) {

    profileImage.src = PORTFOLIO_CONFIG.profileImage;

    profileImage.addEventListener("error", () => {

        profileImage.alt = "Profile photograph could not be loaded";

        console.error("Please check your profile image path.");

    });

}


// =====================================================
// RESUME DOWNLOAD
// =====================================================

const resumeButton = document.getElementById("resumeButton");

if (resumeButton) {

    if (PORTFOLIO_CONFIG.resumePath) {

        resumeButton.href = PORTFOLIO_CONFIG.resumePath;
        resumeButton.setAttribute("download", "Nandini_Rajpoot_Resume.pdf");

    } else {

        resumeButton.style.display = "none";

    }

}


// =====================================================
// SOCIAL PROFILE LINKS
// =====================================================

const socialLinks = {

    github: [
        "githubLink",
        "githubCard",
        "footerGithub"
    ],

    linkedin: [
        "linkedinLink",
        "linkedinCard",
        "footerLinkedin"
    ]

};


socialLinks.github.forEach(id => {

    configureLink(id, PORTFOLIO_CONFIG.github);

});


socialLinks.linkedin.forEach(id => {

    configureLink(id, PORTFOLIO_CONFIG.linkedin);

});


// EMAIL LINKS

const email = PORTFOLIO_CONFIG.email;

const emailElements = [
    "emailLink",
    "emailCard",
    "footerEmail"
];

emailElements.forEach(id => {

    const element = document.getElementById(id);

    if (!element) return;

    if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        element.href = `mailto:${email}`;

    } else {

        element.style.display = "none";

    }

});


// Display contact email

const contactEmail = document.getElementById("contactEmail");

if (contactEmail) {

    contactEmail.textContent =
        email || "Add your email in script.js";

}


// =====================================================
// EDUCATION DETAILS
// =====================================================

document.getElementById("collegeName").textContent =
    PORTFOLIO_CONFIG.college;

document.getElementById("graduationYear").textContent =
    PORTFOLIO_CONFIG.graduationYear;


// =====================================================
// PROJECT GALLERY
// =====================================================

const projectContainer =
    document.getElementById("projectContainer");


function createProjectCard(project, index) {

    const card = document.createElement("div");

    card.className = "col-md-6 col-lg-4 reveal";


    const technologyTags = project.technologies
        .map(technology => `<span>${technology}</span>`)
        .join("");


    const liveButton = isValidWebURL(project.liveDemo)
        ? `
            <a href="${project.liveDemo}"
               target="_blank"
               rel="noopener noreferrer"
               class="project-btn">

               <i class="bi bi-box-arrow-up-right"></i>
               Live Demo

            </a>
          `
        : "";


    const githubButton = isValidWebURL(project.githubRepo)
        ? `
            <a href="${project.githubRepo}"
               target="_blank"
               rel="noopener noreferrer"
               class="project-btn outline">

               <i class="bi bi-github"></i>
               GitHub Code

            </a>
          `
        : "";


    card.innerHTML = `

        <article class="project-card">

            <div class="project-image">

                <img
                    src="${project.image}"
                    alt="${project.name} project preview"
                    loading="lazy"
                >

                <span class="project-number">
                    0${index + 1}
                </span>

            </div>

            <div class="project-body">

                <h3>${project.name}</h3>

                <p>${project.description}</p>

                <div class="project-tags">
                    ${technologyTags}
                </div>

                <div class="project-actions">

                    ${liveButton}

                    ${githubButton}

                </div>

            </div>

        </article>

    `;


    const image = card.querySelector("img");

    image.addEventListener("error", () => {

        image.style.display = "none";

    });


    return card;

}


// Render all projects

function renderProjects() {

    if (!projectContainer) return;

    projectContainer.innerHTML = "";

    PORTFOLIO_CONFIG.projects.forEach((project, index) => {

        const projectCard =
            createProjectCard(project, index);

        projectContainer.appendChild(projectCard);

    });

}

renderProjects();


// =====================================================
// MOBILE NAVIGATION
// =====================================================

const menuToggle = document.getElementById("menuToggle");

const navbarMenu = document.getElementById("navbarMenu");


menuToggle.addEventListener("click", () => {

    const isOpen = navbarMenu.classList.toggle("show");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.innerHTML = isOpen
        ? '<i class="bi bi-x-lg"></i>'
        : '<i class="bi bi-list"></i>';

});


// Close menu when clicking navigation links

document.querySelectorAll(".navbar-nav .nav-link")
    .forEach(link => {

        link.addEventListener("click", () => {

            navbarMenu.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.innerHTML =
                '<i class="bi bi-list"></i>';

        });

    });


// Close menu when clicking outside

document.addEventListener("click", (event) => {

    const clickedInsideNavbar =
        navbarMenu.contains(event.target) ||
        menuToggle.contains(event.target);

    if (!clickedInsideNavbar) {

        navbarMenu.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML =
            '<i class="bi bi-list"></i>';

    }

});


// =====================================================
// SMOOTH SCROLLING
// =====================================================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event) {

        const targetId = this.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


// =====================================================
// SCROLL REVEAL ANIMATION
// =====================================================

const revealObserver = new IntersectionObserver(

    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);


function observeRevealElements() {

    document.querySelectorAll(".reveal:not(.visible)")
        .forEach(element => {

            revealObserver.observe(element);

        });

}

observeRevealElements();


// Observe dynamically created project cards

const projectObserver = new MutationObserver(() => {

    observeRevealElements();

});

projectObserver.observe(projectContainer, {
    childList: true
});


// =====================================================
// BACK TO TOP BUTTON
// =====================================================

const backToTop = document.getElementById("backToTop");


window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});


backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// =====================================================
// CONTACT FORM VALIDATION
// =====================================================

const contactForm = document.getElementById("contactForm");

const formStatus = document.getElementById("formStatus");


function showError(input, message) {

    const errorElement =
        input.parentElement.querySelector(".error-message");

    errorElement.textContent = message;

    input.style.borderColor = "#c04454";

}


function clearError(input) {

    const errorElement =
        input.parentElement.querySelector(".error-message");

    errorElement.textContent = "";

    input.style.borderColor = "";

}


// Validate fields as the user types

contactForm.querySelectorAll("input, textarea")
    .forEach(input => {

        input.addEventListener("input", () => {

            clearError(input);

        });

    });


contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    formStatus.textContent = "";

    const name =
        document.getElementById("contactName");

    const senderEmail =
        document.getElementById("contactEmailInput");

    const subject =
        document.getElementById("contactSubject");

    const message =
        document.getElementById("contactMessage");


    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let isValid = true;


    // Name validation

    if (name.value.trim().length < 2) {

        showError(name, "Please enter your name.");

        isValid = false;

    } else {

        clearError(name);

    }


    // Email validation

    if (!emailPattern.test(senderEmail.value.trim())) {

        showError(senderEmail, "Please enter a valid email.");

        isValid = false;

    } else {

        clearError(senderEmail);

    }


    // Subject validation

    if (subject.value.trim().length < 3) {

        showError(subject, "Please enter a subject.");

        isValid = false;

    } else {

        clearError(subject);

    }


    // Message validation

    if (message.value.trim().length < 10) {

        showError(message, "Message must contain at least 10 characters.");

        isValid = false;

    } else {

        clearError(message);

    }


    if (!isValid) {

        formStatus.textContent =
            "Please correct the highlighted fields.";

        return;

    }


    // A real email address is required.
    // This opens the visitor's email application.
    // It does NOT send email automatically.

    if (
        !email ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {

        formStatus.textContent =
            "Please add your receiving email address in script.js first.";

        return;

    }


    const emailSubject =
        encodeURIComponent(subject.value.trim());

    const emailBody =
        encodeURIComponent(

            `Hello Nandini,

${message.value.trim()}

From: ${name.value.trim()}
Email: ${senderEmail.value.trim()}`

        );


    const mailtoURL =
        `mailto:${email}?subject=${emailSubject}&body=${emailBody}`;


    formStatus.textContent =
        "Opening your email application. Please send the prepared email there.";


    window.location.href = mailtoURL;

});


// =====================================================
// CURRENT YEAR IN FOOTER
// =====================================================

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


// =====================================================
// END OF PORTFOLIO JAVASCRIPT
// =====================================================

