// ==================================================
// API CONFIGURATION
// ==================================================

const API_URL = "/api/v1/theatre-bookings";


// ==================================================
// CUSTOMER NAME
// ==================================================

const customerNameInput = document.getElementById("customerName");

const customerNamePattern = /^[A-Za-z]+$/;

// Block invalid characters while typing.
customerNameInput.addEventListener("keydown", function (event) {

    const allowedControlKeys = [
        "Backspace",
        "Delete",
        "Tab",
        "ArrowLeft",
        "ArrowRight",
        "Home",
        "End",
        "Enter"
    ];

    if (
        allowedControlKeys.includes(event.key) ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey
    ) {
        return;
    }

    if (!/^[A-Za-z]$/.test(event.key)) {
        event.preventDefault();
    }

});

// Remove invalid characters from pasted or inserted content.
customerNameInput.addEventListener("input", function () {

    this.value = this.value.replace(/[^A-Za-z]/g, "");

});


// ==================================================
// MOVIE SELECTION
// ==================================================

const movieNameInput = document.getElementById("movieName");

const availableMovies = [
    "Kantara",
    "Pushpa 2",
    "3 Idiots",
    "KGF 2",
    "12th Fail"
];


// ==================================================
// TICKET PRICE
// ==================================================

const ticketPriceInput = document.getElementById("ticketPrice");

const allowedTicketPrices = [250, 180, 120];


// ==================================================
// SHOW DATE SELECTION
// ==================================================

const showDateInput = document.getElementById("showDate");
const customShowDateInput = document.getElementById("customShowDate");
const selectedShowDateText = document.getElementById("selectedShowDate");
const dateButtons = document.querySelectorAll(".date-btn");

// Get local date in YYYY-MM-DD format.
function getLocalDateString(date) {

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;

}

// Format date as DD-MM-YYYY.
function formatDate(dateString) {

    const [year, month, day] = dateString.split("-");

    return `${day}-${month}-${year}`;

}

// Identify Today, Tomorrow and Next Day.
function getDateType(dateString) {

    const selectedDate = new Date(dateString + "T00:00:00");

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const nextDay = new Date(today);
    nextDay.setDate(today.getDate() + 2);

    if (selectedDate.getTime() === today.getTime()) {
        return "Today";
    }

    if (selectedDate.getTime() === tomorrow.getTime()) {
        return "Tomorrow";
    }

    if (selectedDate.getTime() === nextDay.getTime()) {
        return "Next Day";
    }

    return formatDate(dateString);

}

// Select show date.
function selectShowDate(dateString) {

    const today = getLocalDateString(new Date());

    if (!dateString) {
        return;
    }

    if (dateString < today) {

        alert("Past dates cannot be selected.");
        return;

    }

    showDateInput.value = dateString;
    customShowDateInput.value = dateString;

    selectedShowDateText.textContent =
        "Selected Date: " + getDateType(dateString);

    dateButtons.forEach(button => {

        const isSelected = button.dataset.date === dateString;

        button.classList.toggle("btn-primary", isSelected);
        button.classList.toggle("btn-outline-primary", !isSelected);
        button.classList.toggle("active", isSelected);

    });

}

// Set minimum selectable date.
customShowDateInput.min = getLocalDateString(new Date());

// Handle quick date selection.
dateButtons.forEach(button => {

    button.addEventListener("click", function () {

        const today = new Date();

        if (button.dataset.date === "today") {

            selectShowDate(getLocalDateString(today));

        } else if (button.dataset.date === "tomorrow") {

            today.setDate(today.getDate() + 1);
            selectShowDate(getLocalDateString(today));

        } else if (button.dataset.date === "nextday") {

            today.setDate(today.getDate() + 2);
            selectShowDate(getLocalDateString(today));

        }

    });

});

// Handle calendar date selection.
customShowDateInput.addEventListener("change", function () {

    selectShowDate(this.value);

});


// ==================================================
// SHOW TIME SELECTION
// ==================================================

const showTimeInput = document.getElementById("showTime");
const selectedShowTimeText = document.getElementById("selectedShowTime");
const showtimeButtons = document.querySelectorAll(".showtime-btn");

const allowedShowtimes = [
    "10:00",
    "12:30",
    "15:30",
    "18:30",
    "21:30"
];

const showtimeLabels = {
    "10:00": "10:00 AM",
    "12:30": "12:30 PM",
    "15:30": "03:30 PM",
    "18:30": "06:30 PM",
    "21:30": "09:30 PM"
};

// Select showtime.
function selectShowTime(time) {

    if (!allowedShowtimes.includes(time)) {
        return;
    }

    showTimeInput.value = time;

    selectedShowTimeText.textContent =
        "Selected Time: " + showtimeLabels[time];

    showtimeButtons.forEach(button => {

        const isSelected = button.dataset.time === time;

        button.classList.toggle("btn-primary", isSelected);
        button.classList.toggle("btn-outline-primary", !isSelected);
        button.classList.toggle("active", isSelected);

    });

}

// Handle showtime button clicks.
showtimeButtons.forEach(button => {

    button.addEventListener("click", function () {

        selectShowTime(button.dataset.time);

    });

});


// ==================================================
// BOOKING FORM ELEMENTS
// ==================================================

const bookingForm = document.getElementById("bookingForm");
const bookingIdInput = document.getElementById("bookingId");
const seatsBookedInput = document.getElementById("seatsBooked");
const submitButton = document.getElementById("submitButton");
const clearButton = document.getElementById("clearButton");


// ==================================================
// API ERROR HANDLING
// ==================================================

// Read error message from backend.
async function getErrorMessage(response) {

    try {

        const errorData = await response.json();

        if (errorData.message) {
            return errorData.message;
        }

        if (errorData.errors) {
            return Object.values(errorData.errors).join("\n");
        }

        return "Something went wrong. Please try again.";

    } catch (error) {

        return "Request failed. Please try again.";

    }

}


// ==================================================
// HTML SECURITY
// ==================================================

// Escape special HTML characters.
function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, character => {

        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return characters[character];

    });

}


// ==================================================
// BOOKING TABLE
// ==================================================

const bookingTableBody = document.getElementById("bookingTableBody");

// Display bookings in the table.
function displayBookings(bookings) {

    bookingTableBody.innerHTML = "";

    if (!bookings || bookings.length === 0) {

        bookingTableBody.innerHTML = `
            <tr>
                <td colspan="9" class="text-center">
                    No bookings found.
                </td>
            </tr>
        `;

        return;

    }

    bookings.forEach(booking => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(booking.bookingId)}</td>

            <td>${escapeHTML(booking.customerName)}</td>

            <td>${escapeHTML(booking.movieName)}</td>

            <td>${escapeHTML(formatDate(booking.showDate))}</td>

            <td>${escapeHTML(showtimeLabels[booking.showTime] || booking.showTime)}</td>

            <td>₹${escapeHTML(booking.ticketPrice)}</td>

            <td>${escapeHTML(booking.seatsBooked)}</td>

            <td>₹${escapeHTML(booking.totalAmount)}</td>

            <td>
                <button
                    class="btn btn-warning btn-sm"
                    data-action="edit"
                    data-id="${escapeHTML(booking.bookingId)}"
                >
                    Edit
                </button>

                <button
                    class="btn btn-danger btn-sm"
                    data-action="delete"
                    data-id="${escapeHTML(booking.bookingId)}"
                >
                    Delete
                </button>
            </td>
        `;

        bookingTableBody.appendChild(row);

    });

}


// ==================================================
// LOAD ALL BOOKINGS
// ==================================================

// Fetch all bookings from backend.
async function loadBookings() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {

            throw new Error(await getErrorMessage(response));

        }

        const bookings = await response.json();

        displayBookings(bookings);

    } catch (error) {

        alert("Unable to load bookings: " + error.message);

    }

}


// ==================================================
// CREATE AND UPDATE BOOKING
// ==================================================

// Handle booking form submission.
bookingForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const bookingId = bookingIdInput.value;

    const customerName = customerNameInput.value.trim();

    const movieName = movieNameInput.value;

    const showDate = showDateInput.value;

    const showTime = showTimeInput.value;

    const ticketPrice = Number(ticketPriceInput.value);

    const seatsBooked = Number(seatsBookedInput.value);


    // Validate customer name.
    if (!customerNamePattern.test(customerName)) {

        alert("Customer name must contain letters only.");
        customerNameInput.focus();
        return;

    }


    // Validate movie.
    if (!availableMovies.includes(movieName)) {

        alert("Please select an available movie.");
        movieNameInput.focus();
        return;

    }


    // Validate show date.
    const today = getLocalDateString(new Date());

    if (!showDate || showDate < today) {

        alert("Please select a valid show date.");
        return;

    }


    // Validate showtime.
    if (!allowedShowtimes.includes(showTime)) {

        alert("Please select a showtime.");
        return;

    }


    // Validate ticket price.
    if (!allowedTicketPrices.includes(ticketPrice)) {

        alert("Please select a valid ticket price.");
        ticketPriceInput.focus();
        return;

    }


    // Validate seats.
    if (!Number.isInteger(seatsBooked) || seatsBooked <= 0) {

        alert("Please enter a valid number of seats.");
        seatsBookedInput.focus();
        return;

    }


    // Create booking object.
    const booking = {

        customerName: customerName,

        movieName: movieName,

        showDate: showDate,

        showTime: showTime,

        ticketPrice: ticketPrice,

        seatsBooked: seatsBooked

    };


    try {

        let response;

        if (bookingId) {

            // Update existing booking.
            response = await fetch(`${API_URL}/${bookingId}`, {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(booking)

            });

        } else {

            // Create new booking.
            response = await fetch(API_URL, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(booking)

            });

        }


        if (!response.ok) {

            throw new Error(await getErrorMessage(response));

        }


        alert(
            bookingId
                ? "Booking updated successfully!"
                : "Ticket booked successfully!"
        );


        resetForm();

        await loadBookings();

    } catch (error) {

        alert("Error: " + error.message);

    }

});


// ==================================================
// EDIT BOOKING
// ==================================================

// Fetch booking details and fill the form.
async function editBooking(id) {

    try {

        const response = await fetch(`${API_URL}/${id}`);

        if (!response.ok) {

            throw new Error(await getErrorMessage(response));

        }

        const booking = await response.json();


        bookingIdInput.value = booking.bookingId;

        customerNameInput.value = booking.customerName;

        movieNameInput.value = booking.movieName;

        ticketPriceInput.value = String(booking.ticketPrice);

        seatsBookedInput.value = booking.seatsBooked;

        selectShowDate(booking.showDate);

        selectShowTime(booking.showTime);


        submitButton.textContent = "Update Booking";

        submitButton.classList.remove("btn-primary");

        submitButton.classList.add("btn-success");


        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    } catch (error) {

        alert("Unable to edit booking: " + error.message);

    }

}


// ==================================================
// DELETE BOOKING
// ==================================================

// Delete booking by ID.
async function deleteBooking(id) {

    const confirmation = confirm(
        "Are you sure you want to delete this booking?"
    );

    if (!confirmation) {
        return;
    }

    try {

        const response = await fetch(`${API_URL}/${id}`, {

            method: "DELETE"

        });

        if (!response.ok) {

            throw new Error(await getErrorMessage(response));

        }

        alert("Booking deleted successfully!");

        await loadBookings();

    } catch (error) {

        alert("Unable to delete booking: " + error.message);

    }

}


// ==================================================
// BOOKING TABLE EVENT HANDLING
// ==================================================

// Handle Edit and Delete button clicks.
bookingTableBody.addEventListener("click", function (event) {

    const button = event.target.closest("button");

    if (!button) {
        return;
    }

    const id = button.dataset.id;

    const action = button.dataset.action;

    if (action === "edit") {

        editBooking(id);

    } else if (action === "delete") {

        deleteBooking(id);

    }

});


// ==================================================
// FILTER BOOKINGS BY DATE
// ==================================================

const filterDateInput = document.getElementById("filterDate");
const filterDateButton = document.getElementById("filterDateButton");

// Fetch bookings by date.
async function filterByDate() {

    const showDate = filterDateInput.value;

    if (!showDate) {

        alert("Please select a date to filter.");
        return;

    }

    try {

        const response = await fetch(
            `${API_URL}/reports/date?showDate=${encodeURIComponent(showDate)}`
        );

        if (!response.ok) {

            throw new Error(await getErrorMessage(response));

        }

        const bookings = await response.json();

        displayBookings(bookings);

    } catch (error) {

        alert("Date filter failed: " + error.message);

    }

}

// Handle date filter button.
filterDateButton.addEventListener("click", filterByDate);


// ==================================================
// FILTER BOOKINGS BY MOVIE
// ==================================================

const filterMovieInput = document.getElementById("filterMovie");
const filterMovieButton = document.getElementById("filterMovieButton");

const movieNamePattern = /^[A-Za-z0-9][A-Za-z0-9 ]*$/;

// Sanitize movie filter input.
filterMovieInput.addEventListener("input", function () {

    this.value = this.value.replace(/[^A-Za-z0-9 ]/g, "");

});

// Fetch bookings by movie.
async function filterByMovie() {

    const movieName = filterMovieInput.value.trim();

    if (!movieName) {

        alert("Please enter a movie name.");
        return;

    }

    if (!movieNamePattern.test(movieName)) {

        alert("Please enter a valid movie name.");
        return;

    }

    try {

        const response = await fetch(
            `${API_URL}/reports/movie?movieName=${encodeURIComponent(movieName)}`
        );

        if (!response.ok) {

            throw new Error(await getErrorMessage(response));

        }

        const bookings = await response.json();

        displayBookings(bookings);

    } catch (error) {

        alert("Movie filter failed: " + error.message);

    }

}

// Handle movie filter button.
filterMovieButton.addEventListener("click", filterByMovie);


// ==================================================
// FILTER BOOKINGS BY CUSTOMER
// ==================================================

const filterCustomerInput = document.getElementById("filterCustomer");
const filterCustomerButton = document.getElementById("filterCustomerButton");

// Block invalid customer filter characters.
filterCustomerInput.addEventListener("keydown", function (event) {

    const allowedControlKeys = [
        "Backspace",
        "Delete",
        "Tab",
        "ArrowLeft",
        "ArrowRight",
        "Home",
        "End",
        "Enter"
    ];

    if (
        allowedControlKeys.includes(event.key) ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey
    ) {
        return;
    }

    if (!/^[A-Za-z]$/.test(event.key)) {
        event.preventDefault();
    }

});

// Remove invalid pasted characters.
filterCustomerInput.addEventListener("input", function () {

    this.value = this.value.replace(/[^A-Za-z]/g, "");

});

// Fetch bookings by customer.
async function filterByCustomer() {

    const customerName = filterCustomerInput.value.trim();

    if (!customerName) {

        alert("Please enter a customer name.");
        return;

    }

    if (!customerNamePattern.test(customerName)) {

        alert("Please enter a valid customer name.");
        return;

    }

    try {

        const response = await fetch(
            `${API_URL}/reports/customer?customerName=${encodeURIComponent(customerName)}`
        );

        if (!response.ok) {

            throw new Error(await getErrorMessage(response));

        }

        const bookings = await response.json();

        displayBookings(bookings);

    } catch (error) {

        alert("Customer filter failed: " + error.message);

    }

}

// Handle customer filter button.
filterCustomerButton.addEventListener("click", filterByCustomer);


// ==================================================
// RESET BOOKING FORM
// ==================================================

// Reset booking form and selected buttons.
function resetForm() {

    bookingForm.reset();

    bookingIdInput.value = "";


    // Reset show date.
    showDateInput.value = "";

    customShowDateInput.value = "";

    selectedShowDateText.textContent = "No date selected";

    dateButtons.forEach(button => {

        button.classList.remove("btn-primary", "active");

        button.classList.add("btn-outline-primary");

    });


    // Reset showtime.
    showTimeInput.value = "";

    selectedShowTimeText.textContent = "No time selected";

    showtimeButtons.forEach(button => {

        button.classList.remove("btn-primary", "active");

        button.classList.add("btn-outline-primary");

    });


    // Reset submit button.
    submitButton.textContent = "Book Ticket";

    submitButton.classList.remove("btn-success");

    submitButton.classList.add("btn-primary");

}

// Handle clear button.
clearButton.addEventListener("click", resetForm);


// ==================================================
// SHOW ALL BOOKINGS
// ==================================================

// Clear filters and reload all bookings.
const showAllButton = document.getElementById("showAllButton");

showAllButton.addEventListener("click", function () {

    filterDateInput.value = "";

    filterMovieInput.value = "";

    filterCustomerInput.value = "";

    loadBookings();

});


// ==================================================
// INITIALIZE APPLICATION
// ==================================================

// Load bookings when application starts.
loadBookings();