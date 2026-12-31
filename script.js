/* EVENT SEARCH */

let activeCategory = "All";

function displayEvents() {

    let search = document.getElementById("searchInput").value.toLowerCase();

    let cards = document.querySelectorAll(".event-card");

    let count = 0;

    cards.forEach(function(card) {

        let category = card.dataset.category;
        let text = card.innerText.toLowerCase();

        let matchesSearch = text.includes(search);

        let matchesCategory =
            activeCategory === "All" ||
            category === activeCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "block";
            count++;
        } else {
            card.style.display = "none";
        }

    });

    document.getElementById("noResults").style.display =
        count === 0 ? "block" : "none";
}


/* SEARCH INPUT */

document.getElementById("searchInput")
.addEventListener("input", displayEvents);


/* CATEGORY FILTER */

function filterEvents(category, button) {

    activeCategory = category;

    document.querySelectorAll(".filters button")
    .forEach(function(btn) {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    displayEvents();
}


/* OPEN BOOKING FORM */

function openBooking(eventName) {

    document.getElementById("selectedEvent").innerText =
        "Selected Event: " + eventName;

    document.getElementById("bookingStatus").innerText = "";

    document.getElementById("bookingForm").reset();

    document.getElementById("bookingModal").style.display = "flex";

    document.getElementById("bookingName").focus();
}


/* CLOSE BOOKING FORM */

function closeBooking() {

    document.getElementById("bookingModal").style.display = "none";
}


/* SAVE BOOKING */

document.getElementById("bookingForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("bookingName").value;

    let email = document.getElementById("bookingEmail").value;

    let tickets = document.getElementById("ticketCount").value;

    let selectedEvent = document.getElementById("selectedEvent").innerText;

    let bookings = JSON.parse(
        localStorage.getItem("eventBookings") || "[]"
    );

    bookings.push({
        name: name,
        email: email,
        tickets: tickets,
        event: selectedEvent,
        date: new Date().toLocaleString()
    });

    localStorage.setItem(
        "eventBookings",
        JSON.stringify(bookings)
    );

    document.getElementById("bookingStatus").innerText =
        "Booking Successful! Thank You " + name;

    this.reset();

});


/* CLOSE POPUP OUTSIDE */

window.addEventListener("click", function(event) {

    let modal = document.getElementById("bookingModal");

    if (event.target === modal) {
        closeBooking();
    }

});


/* CONTACT FORM */

document.getElementById("contactForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("contactName").value;

    document.getElementById("contactStatus").innerText =
        "Thank you " + name + "! Your message has been recorded.";

    this.reset();

});