
// Select the billing buttons
const monthlyButton = document.getElementById("monthly");
const yearlyButton = document.getElementById("yearly");

// Select all prices, billing units and billing notes
const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".unit");
const billingNotes = document.querySelectorAll(".billing-note");
const saveLabel = document.querySelector(".save-label");

// Function to change the billing period
function setPeriod(period) {

    // Update every plan's price
    prices.forEach(function(price) {
        price.textContent = price.dataset[period];
    });

    // Update the billing labels
    units.forEach(function(unit) {
        unit.textContent =
            period === "monthly" ? "/ month" : "/ year";
    });

    billingNotes.forEach(function(note) {
        note.textContent =
            period === "monthly"
                ? "Billed monthly"
                : "Billed annually";
    });

    // Update button appearance and accessibility
    monthlyButton.classList.toggle(
        "active",
        period === "monthly"
    );

    yearlyButton.classList.toggle(
        "active",
        period === "yearly"
    );

    monthlyButton.setAttribute(
        "aria-pressed",
        String(period === "monthly")
    );

    yearlyButton.setAttribute(
        "aria-pressed",
        String(period === "yearly")
    );

    saveLabel.style.display =
    period === "yearly" ? "inline-block" : "none";
}

// Listen for button clicks
monthlyButton.addEventListener("click", function() {
    setPeriod("monthly");
});

yearlyButton.addEventListener("click", function() {
    setPeriod("yearly");
});

// Set monthly billing as the default
setPeriod("monthly");
