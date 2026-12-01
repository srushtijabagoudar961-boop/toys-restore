
/* ==========================================
   TOYS RESTORE - MAIN JAVASCRIPT
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {

    console.log("TOYS RESTORE JavaScript Connected!");

    // ======================================
    // 1. MOBILE NAVIGATION
    // ======================================

    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    if (menuToggle && mainNav) {

        menuToggle.addEventListener("click", () => {

            const isOpen = mainNav.classList.toggle("active");

            menuToggle.textContent = isOpen ? "✕" : "☰";

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });

        // Close menu after clicking a navigation link

        mainNav.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                mainNav.classList.remove("active");

                menuToggle.textContent = "☰";

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });

    }


    // ======================================
    // 2. LOGIN DIALOG
    // ======================================

    const loginOpen = document.getElementById("loginOpen");
    const loginClose = document.getElementById("loginClose");
    const loginDialog = document.getElementById("loginDialog");
    const dialogBooking = document.getElementById("dialogBooking");

    if (loginOpen && loginDialog) {

        loginOpen.addEventListener("click", () => {

            if (!loginDialog.open) {
                loginDialog.showModal();
            }

        });

    }

    if (loginClose && loginDialog) {

        loginClose.addEventListener("click", () => {

            loginDialog.close();

        });

    }

    if (dialogBooking && loginDialog) {

        dialogBooking.addEventListener("click", () => {

            loginDialog.close();

        });

    }

    // Close dialog when clicking outside its content

    if (loginDialog) {

        loginDialog.addEventListener("click", event => {

            if (event.target === loginDialog) {
                loginDialog.close();
            }

        });

    }


    // ======================================
    // 3. RESTORATION BOOKING FORM
    // ======================================

    const bookingForm = document.getElementById("bookingForm");

    const formMessage = document.getElementById("formMessage");

    if (bookingForm) {

        bookingForm.addEventListener("submit", async event => {

            event.preventDefault();

            if (!bookingForm.reportValidity()) {
                return;
            }

            const submitButton =
                bookingForm.querySelector('button[type="submit"]');

            // Collect customer information

            const bookingData = {

                name: document
                    .getElementById("customerName")
                    .value.trim(),

                email: document
                    .getElementById("customerEmail")
                    .value.trim(),

                toyName: document
                    .getElementById("toyName")
                    .value.trim(),

                description: document
                    .getElementById("toyDescription")
                    .value.trim()

            };

            // Additional validation

            if (
                !bookingData.name ||
                !bookingData.email ||
                !bookingData.toyName ||
                !bookingData.description
            ) {

                formMessage.textContent =
                    "Please complete all the fields.";

                formMessage.style.color = "#d9534f";

                return;

            }

            // Prevent duplicate submissions

            submitButton.disabled = true;

            submitButton.textContent = "Submitting...";

            formMessage.textContent =
                "Sending your restoration request...";

            formMessage.style.color = "#8770c8";

            try {

                // Connect to Node.js backend

                const response = await fetch("/api/requests", {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(bookingData)

                });

                const result = await response.json();

                if (!response.ok || !result.success) {

                    throw new Error(
                        result.message || "Request submission failed."
                    );

                }

                // Success message

                formMessage.textContent =
                    "♡ " + result.message +
                    " Your request ID is " + result.request.id;

                formMessage.style.color = "#23865a";

                // Clear form after successful submission

                bookingForm.reset();

                console.log(
                    "Booking successfully submitted:",
                    result.request
                );

            } catch (error) {

                console.error("Booking Error:", error);

                formMessage.textContent =
                    error.message ||
                    "Unable to connect to the server. Please try again.";

                formMessage.style.color = "#d9534f";

            } finally {

                // Enable button again

                submitButton.disabled = false;

                submitButton.textContent =
                    "Submit Restoration Request →";

            }

        });

    }


    // ======================================
    // 4. CHECK BACKEND CONNECTION
    // ======================================

    async function checkBackendConnection() {

        try {

            const response = await fetch("/api/health");

            if (!response.ok) {
                throw new Error("Backend health check failed.");
            }

            const result = await response.json();

            console.log(
                "Backend Status:",
                result.message
            );

        } catch (error) {

            console.error(
                "Backend connection error:",
                error.message
            );

        }

    }

    checkBackendConnection();


    // ======================================
    // 5. CURRENT YEAR IN FOOTER
    // ======================================

    const footerYear = document.querySelector(".footer small");

    if (footerYear) {

        footerYear.textContent =
            `© ${new Date().getFullYear()} TOYS RESTORE. Made with love.`;

    }


    // ======================================
    // 6. WEBSITE INITIALIZATION
    // ======================================

    console.log("--------------------------------");
    console.log("TOYS RESTORE WEBSITE INITIALIZED");
    console.log("Navigation: Ready");
    console.log("Booking Form: Ready");
    console.log("Login Dialog: Ready");
    console.log("Backend Check: Started");
    console.log("--------------------------------");

});
