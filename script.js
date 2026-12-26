
// كلمة المرور
const SITE_PASSWORD = "2712";

document.addEventListener("DOMContentLoaded", () => {

    // 1. تسجيل الدخول
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", (event) => {

            event.preventDefault();

            const entered =
                document.getElementById("passwordInput").value;

            const error =
                document.getElementById("loginError");

            if (entered === SITE_PASSWORD) {

                sessionStorage.setItem("birthdayAccess", "yes");

                window.location.href = "welcome.html";

            } else {

                error.textContent =
                    "الباسورد مش مظبوط يا نسوم، جربي تاني ♡";

            }

        });
    }

    // 2. قائمة الموبايل
    const menuToggle =
        document.getElementById("menuToggle");

    const mainNav =
        document.getElementById("mainNav");

    if (menuToggle && mainNav) {

        menuToggle.addEventListener("click", () => {

            mainNav.classList.toggle("open");

        });
    }

    // 3. فتح الرسالة
    const openLetter =
        document.getElementById("openLetter");

    if (openLetter) {

        openLetter.addEventListener("click", () => {

            document
                .getElementById("letterEnvelope")
                .classList.add("hidden");

            document
                .getElementById("letterPaper")
                .classList.remove("hidden");

        });
    }

    // 4. إطفاء الشموع
    const blowCandles =
        document.getElementById("blowCandles");

    if (blowCandles) {

        blowCandles.addEventListener("click", () => {

            document.getElementById("cake").textContent = "🍰";

            document.getElementById("wishMessage").textContent =
                "كل سنة وإنتِ طيبة يا نسوم! يا رب كل أمنياتك تتحقق 💗";

            blowCandles.textContent = "يلا نحتفل! 🎉";

            const confetti =
                document.getElementById("confetti");

            const symbols = ["💗", "✨", "🎀", "🌸", "⭐"];

            confetti.innerHTML = "";

            for (let i = 0; i < 35; i++) {

                const bit = document.createElement("span");

                bit.textContent =
                    symbols[Math.floor(Math.random() * symbols.length)];

                bit.style.left = Math.random() * 100 + "%";

                bit.style.animationDelay =
                    Math.random() * 0.8 + "s";

                confetti.appendChild(bit);

            }

        });
    }

    // 5. السؤال والمفاجأة الأخيرة
    const options =
        document.querySelectorAll(".quiz-option");

    options.forEach((option) => {

        option.addEventListener("click", () => {

            const feedback =
                document.getElementById("quizFeedback");

            if (option.dataset.correct === "true") {

                feedback.textContent =
                    "إجابة صح! ودي فعلًا أمنيتي ليكي دايمًا 🥹";

                document
                    .getElementById("finalMessage")
                    .classList.remove("hidden");

                document
                    .getElementById("quizCard")
                    .classList.add("hidden");

            } else {

                feedback.textContent =
                    "فكري تاني يا نسوم، إنتِ عارفة الإجابة 💗";

            }

        });

    });

});
