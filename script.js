const DISCORD_WEBHOOK_URL =
    "https://discord.com/api/webhooks/1577476416000368651/bMa913maqvPjhrtgvsGRPkCTJAtni_uMH9nW1tc1q03-jQSmI1tcb68zUCJ4zXKl6jln";

const applicationModal = document.getElementById("applicationModal");
const applicationForm = document.getElementById("applicationForm");
const applicationTitle = document.getElementById("applicationTitle");
const applicationType = document.getElementById("applicationType");
const closeApplication = document.getElementById("closeApplication");
const applicationStatus = document.getElementById("applicationStatus");
const submitApplication = document.getElementById("submitApplication");

document.querySelectorAll(".application-card").forEach(card => {
    card.addEventListener("click", () => {
        const type = card.dataset.application;

        applicationType.value = type;
        applicationTitle.textContent = `${type.toUpperCase()} APPLICATION`;

        applicationStatus.className = "application-status";
        applicationStatus.textContent = "";

        applicationModal.classList.add("active");
        document.body.style.overflow = "hidden";
    });
});

function closeModal() {
    applicationModal.classList.remove("active");
    document.body.style.overflow = "";
}

closeApplication.addEventListener("click", closeModal);

document.querySelector(".application-modal-overlay")
    .addEventListener("click", closeModal);

applicationForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    submitApplication.disabled = true;
    submitApplication.textContent = "SUBMITTING...";

    const data = {
        applicationType: applicationType.value,
        discordUsername: document.getElementById("discordUsername").value.trim(),
        ageRange: document.getElementById("ageRange").value,
        experience: document.getElementById("experience").value.trim(),
        whyChoose: document.getElementById("whyChoose").value.trim(),
        portfolio: document.getElementById("portfolio").value.trim(),
        availability: document.getElementById("availability").value.trim()
    };

    const embed = {
        title: `New ${data.applicationType} Application`,
        color: 9109504,

        fields: [
            {
                name: "Discord Username",
                value: data.discordUsername || "Not provided",
                inline: true
            },
            {
                name: "Age Range",
                value: data.ageRange || "Not provided",
                inline: true
            },
            {
                name: "Application Type",
                value: data.applicationType,
                inline: true
            },
            {
                name: "Experience",
                value: data.experience || "Not provided"
            },
            {
                name: "Why Should We Choose You?",
                value: data.whyChoose || "Not provided"
            },
            {
                name: "Portfolio / Examples",
                value: data.portfolio || "None provided"
            },
            {
                name: "Availability",
                value: data.availability || "Not provided"
            }
        ],

        footer: {
            text: "Corrupted Primate Staff Applications"
        },

        timestamp: new Date().toISOString()
    };

    try {
        const response = await fetch(DISCORD_WEBHOOK_URL, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                username: "Corrupted Primate Applications",
                embeds: [embed],
                allowed_mentions: {
                    parse: []
                }
            })
        });

        if (!response.ok) {
            throw new Error("Discord webhook request failed.");
        }

        applicationStatus.className = "application-status success";
        applicationStatus.textContent =
            "Application submitted successfully!";

        applicationForm.reset();

        setTimeout(() => {
            closeModal();
        }, 2500);

    } catch (error) {
        console.error(error);

        applicationStatus.className = "application-status error";
        applicationStatus.textContent =
            "Failed to submit application. Please try again.";
    }

    submitApplication.disabled = false;
    submitApplication.textContent = "SUBMIT APPLICATION";
});
