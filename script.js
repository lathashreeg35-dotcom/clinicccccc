/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuButton =
    document.getElementById("menuButton");

const nav =
    document.getElementById("nav");


menuButton.addEventListener("click", () => {

    nav.classList.toggle("mobile-open");

});


nav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("mobile-open");

    });

});


/* =========================================
   3D HERO MOUSE MOVEMENT
========================================= */

const scene =
    document.querySelector(".medical-scene");

const hero =
    document.querySelector(".hero");


if(scene && hero){

    hero.addEventListener("mousemove", (event) => {

        const rect =
            hero.getBoundingClientRect();

        const x =
            (event.clientX - rect.left)
            / rect.width - .5;

        const y =
            (event.clientY - rect.top)
            / rect.height - .5;


        scene.style.transform = `
            rotateX(${y * -8}deg)
            rotateY(${x * 8}deg)
        `;

    });


    hero.addEventListener("mouseleave", () => {

        scene.style.transform =
            "rotateX(0deg) rotateY(0deg)";

    });

}


/* =========================================
   SCROLL REVEAL
========================================= */

const revealElements =
    document.querySelectorAll(
        ".condition-card, .doctor-card, .about-content, .about-visual, .appointment-form, .review, .location-info, .map-wrapper"
    );


const revealObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if(entry.isIntersecting){

                    entry.target.classList.add(
                        "reveal",
                        "visible"
                    );

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold:.12
        }

    );


revealElements.forEach(element => {

    element.classList.add("reveal");

    revealObserver.observe(element);

});


/* =========================================
   DOCTOR CARD PARALLAX
========================================= */

document
.querySelectorAll(".doctor-card")
.forEach(card => {

    card.addEventListener(
        "mousemove",
        event => {

            const rect =
                card.getBoundingClientRect();

            const x =
                event.clientX - rect.left;

            const y =
                event.clientY - rect.top;

            const rotateX =
                ((y / rect.height) - .5) * -5;

            const rotateY =
                ((x / rect.width) - .5) * 5;


            card.style.transform = `
                perspective(700px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateY(-5px)
            `;

        }
    );


    card.addEventListener(
        "mouseleave",
        () => {

            card.style.transform =
                "perspective(700px) rotateX(0) rotateY(0)";

        }
    );

});


/* =========================================
   REVIEW SLIDER
========================================= */

const reviews =
    document.querySelectorAll(".review");

const prevReview =
    document.getElementById("prevReview");

const nextReview =
    document.getElementById("nextReview");

let currentReview = 0;


function showReview(index){

    reviews.forEach(review => {

        review.classList.remove("active");

    });


    reviews[index].classList.add("active");

}


if(nextReview){

    nextReview.addEventListener(
        "click",
        () => {

            currentReview++;

            if(
                currentReview >=
                reviews.length
            ){

                currentReview = 0;

            }

            showReview(currentReview);

        }
    );

}


if(prevReview){

    prevReview.addEventListener(
        "click",
        () => {

            currentReview--;

            if(currentReview < 0){

                currentReview =
                    reviews.length - 1;

            }

            showReview(currentReview);

        }
    );

}


/* =========================================
   AUTO REVIEW CHANGE
========================================= */

setInterval(() => {

    currentReview++;

    if(
        currentReview >=
        reviews.length
    ){

        currentReview = 0;

    }

    showReview(currentReview);

}, 6500);


/* =========================================
   APPOINTMENT FORM
========================================= */

const appointmentForm =
    document.getElementById(
        "appointmentForm"
    );

const successModal =
    document.getElementById(
        "successModal"
    );

const closeSuccess =
    document.getElementById(
        "closeSuccess"
    );

const successDone =
    document.getElementById(
        "successDone"
    );


appointmentForm.addEventListener(
    "submit",
    event => {

        event.preventDefault();


        const name =
            document.getElementById(
                "name"
            ).value.trim();

        const phone =
            document.getElementById(
                "phone"
            ).value.trim();

        const specialty =
            document.getElementById(
                "specialty"
            ).value;

        const date =
            document.getElementById(
                "date"
            ).value;


        if(
            !name ||
            !phone ||
            !specialty ||
            !date
        ){

            alert(
                "Please fill in all required fields."
            );

            return;

        }


        successModal.classList.add(
            "open"
        );

        document.body.classList.add(
            "modal-open"
        );


        appointmentForm.reset();

    }
);


/* =========================================
   CLOSE SUCCESS MODAL
========================================= */

function closeSuccessModal(){

    successModal.classList.remove(
        "open"
    );

    document.body.classList.remove(
        "modal-open"
    );

}


closeSuccess.addEventListener(
    "click",
    closeSuccessModal
);


successDone.addEventListener(
    "click",
    closeSuccessModal
);


successModal.addEventListener(
    "click",
    event => {

        if(
            event.target ===
            successModal
        ){

            closeSuccessModal();

        }

    }
);


/* =========================================
   DATE VALIDATION
========================================= */

const dateInput =
    document.getElementById("date");

if(dateInput){

    const today =
        new Date()
        .toISOString()
        .split("T")[0];

    dateInput.min = today;

}


/* =========================================
   SMOOTH NAVIGATION
========================================= */

document
.querySelectorAll('a[href^="#"]')
.forEach(link => {

    link.addEventListener(
        "click",
        event => {

            const targetId =
                link.getAttribute("href");

            if(
                targetId === "#" ||
                !document.querySelector(targetId)
            ){

                return;

            }

            event.preventDefault();


            const target =
                document.querySelector(
                    targetId
                );


            const navbarHeight =
                document.querySelector(
                    ".navbar"
                ).offsetHeight;


            const position =
                target.getBoundingClientRect()
                .top +
                window.scrollY -
                navbarHeight;


            window.scrollTo({

                top:position,

                behavior:"smooth"

            });

        }
    );

});


/* =========================================
   CONDITION CARD TILT
========================================= */

document
.querySelectorAll(".condition-card")
.forEach(card => {

    card.addEventListener(
        "mousemove",
        event => {

            if(window.innerWidth < 800)
                return;


            const rect =
                card.getBoundingClientRect();


            const x =
                event.clientX -
                rect.left;

            const y =
                event.clientY -
                rect.top;


            const rotateY =
                ((x / rect.width) - .5) * 4;

            const rotateX =
                ((y / rect.height) - .5) * -4;


            card.style.transform = `
                perspective(900px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                scale(1.01)
            `;

        }
    );


    card.addEventListener(
        "mouseleave",
        () => {

            card.style.transform =
                "perspective(900px) rotateX(0) rotateY(0) scale(1)";

        }
    );

});


/* =========================================
   NAVBAR SCROLL EFFECT
========================================= */

const navbar =
    document.querySelector(".navbar");


window.addEventListener(
    "scroll",
    () => {

        if(window.scrollY > 50){

            navbar.style.boxShadow =
                "0 8px 30px rgba(7,29,43,.08)";

        }else{

            navbar.style.boxShadow =
                "none";

        }

    }
);


/* =========================================
   ESCAPE KEY
========================================= */

document.addEventListener(
    "keydown",
    event => {

        if(
            event.key === "Escape"
        ){

            closeSuccessModal();

        }

    }
);