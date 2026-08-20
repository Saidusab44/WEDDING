/* =========================
   BACKGROUND MUSIC
========================= */

const music = document.getElementById("weddingMusic");
const musicBtn = document.getElementById("musicBtn");

let isPlaying = false;

musicBtn.addEventListener("click", () => {

    if (isPlaying) {

        music.pause();

        musicBtn.innerHTML =
            '<i class="fa-solid fa-music"></i>';

        musicBtn.classList.remove("playing");

        isPlaying = false;

    } else {

        music.play()
            .then(() => {

                musicBtn.innerHTML =
                    '<i class="fa-solid fa-volume-high"></i>';

                musicBtn.classList.add("playing");

                isPlaying = true;

            })
            .catch(() => {

                alert("Please click the music button again to play the music.");

            });

    }

});


/* =========================
   WEDDING COUNTDOWN
========================= */

const weddingDate =
    new Date("December 27, 2026 00:00:00").getTime();


function updateCountdown() {

    const now = new Date().getTime();

    const difference = weddingDate - now;


    if (difference <= 0) {

        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        return;
    }


    const days =
        Math.floor(
            difference / (1000 * 60 * 60 * 24)
        );


    const hours =
        Math.floor(
            (difference % (1000 * 60 * 60 * 24))
            / (1000 * 60 * 60)
        );


    const minutes =
        Math.floor(
            (difference % (1000 * 60 * 60))
            / (1000 * 60)
        );


    const seconds =
        Math.floor(
            (difference % (1000 * 60))
            / 1000
        );


    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");

}


updateCountdown();

setInterval(updateCountdown, 1000);


/* =========================
   FADE-IN ANIMATION
========================= */

const cards =
    document.querySelectorAll(".event-card");


const observer =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";

                }

            });

        },
        {
            threshold: 0.15
        }
    );


cards.forEach(card => {

    card.style.opacity = "0";

    card.style.transform = "translateY(30px)";

    card.style.transition = "all 0.8s ease";

    observer.observe(card);

});