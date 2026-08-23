// =====================================================
// DOWNLOAD RESUME WHEN BUTTON IS CLICKED
// =====================================================

// let btn = document.getElementsByClassName("btn");

// for (let i = 0; i < btn.length; i++) {

//     btn[i].addEventListener("click", function () {

//         const link = document.createElement("a");

//         link.href = "img/Chanchal_Kamble_GRC_Resume-1.pdf";
//         link.download = "Chanchal_Resume.pdf";

//         document.body.appendChild(link);
//         link.click();
//         document.body.removeChild(link);

//     });
// }


// =====================================================
// RESIZE EVENT: ADJUST NAVBAR DISPLAY
// =====================================================

window.addEventListener("resize", () => {

    const navbar = document.querySelector(".dropdown");

    if (!navbar) return;

    if (window.innerWidth >= 768) {

        navbar.style.transform = "translateY(0px)";

    } else {

        navbar.style.transform = "translateY(-500px)";

    }

});


// =====================================================
// SCROLL EVENT: HIGHLIGHT ACTIVE NAVIGATION LINK
// =====================================================

document.addEventListener("scroll", function () {

    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(
        ".nav-container .link a"
    );

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (scrollY >= sectionTop - sectionHeight / 3) {

            currentSection = section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {

            link.classList.add("active");

        }

    });

});


// =====================================================
// TYPEWRITER EFFECT
// =====================================================

const texts = [

    "GRC ANALYST",

    "CYBERSECURITY & COMPLIANCE",

    "INFORMATION SECURITY ANALYST"

];


let speed = 100;
let eraseSpeed = 50;

const textElement = document.querySelector(".typewriter-text");

let textIndex = 0;
let characterIndex = 0;


// -----------------------------------------------------
// TYPE TEXT
// -----------------------------------------------------

function typeWriter() {

    if (!textElement) return;

    if (characterIndex < texts[textIndex].length) {

        textElement.textContent +=
            texts[textIndex].charAt(characterIndex);

        characterIndex++;

        setTimeout(typeWriter, speed);

    } else {

        // Wait before starting erase
        setTimeout(eraseText, 1500);

    }

}


// -----------------------------------------------------
// ERASE TEXT
// -----------------------------------------------------

function eraseText() {

    if (!textElement) return;

    if (textElement.textContent.length > 0) {

        textElement.textContent =
            textElement.textContent.slice(0, -1);

        setTimeout(eraseText, eraseSpeed);

    } else {

        // Move to next text
        textIndex =
            (textIndex + 1) % texts.length;

        // Reset character index
        characterIndex = 0;

        // Start typing next text
        setTimeout(typeWriter, 500);

    }

}


// =====================================================
// INITIALIZE TYPEWRITER
// =====================================================

window.addEventListener("load", () => {

    typeWriter();

});


// =====================================================
// HAMBURGER MENU
// =====================================================

function hamburg() {

    const navbar = document.querySelector(".dropdown");

    if (!navbar) return;

    navbar.style.transform = "translateY(0px)";

}


// =====================================================
// CANCEL / CLOSE MOBILE MENU
// =====================================================

function cancel() {

    const navbar = document.querySelector(".dropdown");

    if (!navbar) return;

    navbar.style.transform = "translateY(-500px)";

}