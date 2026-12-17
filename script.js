function showPage(page, targetSection) {

    const homepageSections = [
        "home",
        "plants",
        "care",
        "gallery",
        "contact"
    ];

    // Hide all homepage sections
    homepageSections.forEach(function(id) {
        const section = document.getElementById(id);

        if (section) {
            section.style.display = "none";
        }
    });

    // Get Login and Registration sections
    const loginSection = document.getElementById("login");
    const registerSection = document.getElementById("register");

    // Hide Login and Registration safely
    if (loginSection) {
        loginSection.style.display = "none";
    }

    if (registerSection) {
        registerSection.style.display = "none";
    }

    // Display the selected page
    if (page === "home") {

        homepageSections.forEach(function(id) {
            const section = document.getElementById(id);

            if (section) {
                section.style.display = "";
            }
        });

        if (targetSection) {
            const target = document.getElementById(targetSection);

            if (target) {
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        } else {
            window.scrollTo(0, 0);
        }

    } else if (page === "login") {

        if (loginSection) {
            loginSection.style.display = "block";
        }

        window.scrollTo(0, 0);

    } else if (page === "signup") {

        if (registerSection) {
            registerSection.style.display = "block";
        }

        window.scrollTo(0, 0);
    }
}

// Load homepage when website opens
document.addEventListener("DOMContentLoaded", function() {
    showPage("home");
});

function filterPlants(category) {
    const plantCards = document.querySelectorAll(".plant-card");

    plantCards.forEach(function(card) {

        const plantCategory = card.dataset.category;

        if (category === "all" || plantCategory.includes(category)) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }

    });
}
function toggleCare(button) {

    const careCard = button.closest(".care-card");
    const careContent = careCard.querySelector(".care-content");

    const isOpen = !careContent.hidden;

    // Close all other care sections
    document.querySelectorAll(".care-card").forEach(function(card) {

        const content = card.querySelector(".care-content");
        const toggleButton = card.querySelector(".care-toggle");

        content.hidden = true;
        toggleButton.setAttribute("aria-expanded", "false");

    });

    // Open the selected section if it was previously closed
    if (!isOpen) {
        careContent.hidden = false;
        button.setAttribute("aria-expanded", "true");
    }

}

function enquire(plant) {

    const plantNameInput = document.getElementById("plantName");
    const messageInput = document.getElementById("message");

    const plantNames = {
        snakePlant: "Snake Plant",
        aloeVera: "Aloe Vera",
        peaceLily: "Peace Lily",
        moneyPlant: "Money Plant",
        daisy: "Daisy Plant",
        rose: "Rose Plant",
        swissCheesePlant: "Swiss cheese plant",
        jadePlant: "Jade Plant",
        arecaPalm: "Areca Palm"
    };

    if (plantNameInput) {
        plantNameInput.value = plantNames[plant] || plant;
    }

    if (messageInput) {
        messageInput.value = "I am interested in buying " + (plantNames[plant] || plant) + ".";
    }

    showPage("home", "contact");
}

document.addEventListener("DOMContentLoaded", function() {

    const registrationForm = document.getElementById("registrationForm");

    if (registrationForm) {

        registrationForm.addEventListener("submit", function(event) {

            event.preventDefault();

            const name = document.getElementById("registerName").value;
            const email = document.getElementById("registerEmail").value;
            const password = document.getElementById("registerPassword").value;
            const confirmPassword = document.getElementById("confirmPassword").value;

            if (password !== confirmPassword) {
                alert("Passwords do not match. Please try again.");
                return;
            }

            if (password.length < 8) {
                alert("Your password must contain at least 8 characters.");
                return;
            }

            alert("Registration form completed successfully, " + name + "!");

            registrationForm.reset();

            showPage("home");

        });

    }

});