
const API_URL = "/api/v1/theatre-bookings";

const bookingForm = document.getElementById("bookingForm");
const bookingTableBody = document.getElementById("bookingTableBody");

// SHOWTIME ELEMENTS
const showTimeInput = document.getElementById("showTime");
const showTimeButtons = document.querySelectorAll(".showtime-btn");
const selectedShowTimeText = document.getElementById("selectedShowTime");

const allowedShowtimes = ["10:00", "12:30", "15:30", "18:30", "21:30"];

// SHOW DATE ELEMENTS
const showDateInput = document.getElementById("showDate");
const customShowDateInput = document.getElementById("customShowDate");
const dateButtons = document.querySelectorAll(".date-btn");
const selectedShowDateText = document.getElementById("selectedShowDate");

document.addEventListener("DOMContentLoaded", loadBookings);


// ==========================================
// SHOW DATE FUNCTIONS
// ==========================================

function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function getDateType(date) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const selected = new Date(date + "T00:00:00");

    const difference = Math.round(
        (selected - today) / 86400000
    );

    if (difference === 0) return "today";
    if (difference === 1) return "tomorrow";
    if (difference === 2) return "nextday";

    return "";
}

function selectShowDate(date) {
    const today = formatDate(new Date());

    if (!date || date < today) {
        showDateInput.value = "";
        customShowDateInput.value = "";

        dateButtons.forEach(button => {
            button.classList.remove("btn-primary");
            button.classList.add("btn-outline-primary");
        });

        selectedShowDateText.textContent =
            "Please select a valid show date.";

        return;
    }

    showDateInput.value = date;
    customShowDateInput.value = date;

    dateButtons.forEach(button => {
        const isSelected = button.dataset.date === getDateType(date);

        button.classList.toggle("btn-primary", isSelected);
        button.classList.toggle("btn-outline-primary", !isSelected);
    });

    const formattedDate = new Date(date + "T00:00:00")
        .toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    selectedShowDateText.textContent =
        `Selected show date: ${formattedDate}`;
}

// PREVENT PAST DATES IN CALENDAR
customShowDateInput.min = formatDate(new Date());

// QUICK DATE BUTTON EVENTS
document.addEventListener("click", function (event) {
    const button = event.target.closest(".date-btn");

    if (!button) return;

    const date = new Date();
    date.setHours(0, 0, 0, 0);

    if (button.dataset.date === "tomorrow") {
        date.setDate(date.getDate() + 1);
    } else if (button.dataset.date === "nextday") {
        date.setDate(date.getDate() + 2);
    }

    selectShowDate(formatDate(date));
});

// CUSTOM CALENDAR DATE EVENT
customShowDateInput.addEventListener("change", function () {
    selectShowDate(this.value);
});


// ==========================================
// SHOWTIME FUNCTIONS
// ==========================================

function selectShowTime(time) {
    if (!allowedShowtimes.includes(time)) {
        showTimeInput.value = "";
        selectedShowTimeText.textContent = "Please select a showtime.";
        return;
    }

    showTimeInput.value = time;

    showTimeButtons.forEach(button => {
        const isSelected = button.dataset.time === time;

        button.classList.toggle("btn-primary", isSelected);
        button.classList.toggle("btn-outline-primary", !isSelected);
    });

    const selectedButton = [...showTimeButtons].find(
        button => button.dataset.time === time
    );

    selectedShowTimeText.textContent =
        `Selected showtime: ${selectedButton.textContent.trim()}`;
}

// SHOWTIME BUTTON EVENTS
document.addEventListener("click", function (event) {
    const button = event.target.closest(".showtime-btn");

    if (!button) return;

    selectShowTime(button.dataset.time);
});


// ==========================================
// CREATE AND UPDATE BOOKING
// ==========================================

bookingForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const bookingId = document.getElementById("bookingId").value;

    const customerName = document.getElementById("customerName").value.trim();
    const movieName = document.getElementById("movieName").value.trim();
    const showDate = showDateInput.value;
    const showTime = showTimeInput.value;
    const seats = Number(document.getElementById("seatsBooked").value);

    // VALIDATION
    if (!customerName || !movieName) {
        alert("Customer name and movie name are required.");
        return;
    }

    if (!showDate || !showTime) {
        alert("Please select both show date and show time.");
        return;
    }

    if (!allowedShowtimes.includes(showTime)) {
        alert("Please select one of the available showtimes.");
        return;
    }

    if (!Number.isInteger(seats) || seats <= 0) {
        alert("Please enter a valid number of seats.");
        return;
    }

    // VALIDATE DATE WITHOUT TIMEZONE CONVERSION
    const localToday = formatDate(new Date());

    if (showDate < localToday) {
        alert("Show date cannot be in the past.");
        return;
    }

    const booking = {
        customerName: customerName,
        movieName: movieName,
        showDate: showDate,
        showTime: showTime,
        seatsBooked: seats
    };

    try {
        const response = await fetch(
            bookingId ? `${API_URL}/${bookingId}` : API_URL,
            {
                method: bookingId ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(booking)
            }
        );

        if (!response.ok) {
            const errorData = await response.text();
            throw new Error(errorData || "Unable to save booking.");
        }

        alert(
            bookingId
                ? "Booking updated successfully!"
                : "Ticket booked successfully!"
        );

        resetForm();
        await loadBookings();

    } catch (error) {
        alert(error.message);
    }
});


// ==========================================
// DISPLAY ALL BOOKINGS
// ==========================================

async function loadBookings() {
    await fetchAndDisplay(API_URL);
}


// ==========================================
// COMMON FETCH AND DISPLAY FUNCTION
// ==========================================

async function fetchAndDisplay(url) {
    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Unable to fetch bookings.");
        }

        const bookings = await response.json();

        bookingTableBody.innerHTML = "";

        if (bookings.length === 0) {
            bookingTableBody.innerHTML =
                `<tr><td colspan="8">No bookings found.</td></tr>`;
            return;
        }

        bookings.forEach(booking => {
            const row = document.createElement("tr");

            const values = [
                booking.bookingId,
                booking.customerName,
                booking.movieName,
                booking.showDate,
                booking.showTime,
                booking.seatsBooked,
                booking.totalAmount
            ];

            values.forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value ?? "";
                row.appendChild(cell);
            });

            const actionCell = document.createElement("td");

            // EDIT BUTTON
            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.className = "btn btn-warning btn-sm action-btn";

            editButton.addEventListener("click", () => editBooking(booking));

            // DELETE BUTTON
            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "btn btn-danger btn-sm action-btn";

            deleteButton.addEventListener("click", () =>
                deleteBooking(booking.bookingId)
            );

            actionCell.append(editButton, deleteButton);
            row.appendChild(actionCell);

            bookingTableBody.appendChild(row);
        });

    } catch (error) {
        alert(error.message);
    }
}


// ==========================================
// SEARCH BY DATE
// ==========================================

async function filterByDate() {
    const date = document.getElementById("filterDate").value;

    if (!date) {
        alert("Please select a date.");
        return;
    }

    const params = new URLSearchParams({
        showDate: date
    });

    await fetchAndDisplay(
        `${API_URL}/reports/date?${params.toString()}`
    );
}


// ==========================================
// SEARCH BY MOVIE
// ==========================================

async function filterByMovie() {
    const movie = document.getElementById("filterMovie").value.trim();

    if (!movie) {
        alert("Please enter a movie name.");
        return;
    }

    const params = new URLSearchParams({
        movieName: movie
    });

    await fetchAndDisplay(
        `${API_URL}/reports/movie?${params.toString()}`
    );
}


// ==========================================
// SEARCH BY CUSTOMER
// ==========================================

async function filterByCustomer() {
    const customer = document.getElementById("filterCustomer").value.trim();

    if (!customer) {
        alert("Please enter a customer name.");
        return;
    }

    const params = new URLSearchParams({
        customerName: customer
    });

    await fetchAndDisplay(
        `${API_URL}/reports/customer?${params.toString()}`
    );
}


// ==========================================
// EDIT BOOKING
// ==========================================

function editBooking(booking) {
    document.getElementById("bookingId").value = booking.bookingId;
    document.getElementById("customerName").value = booking.customerName;
    document.getElementById("movieName").value = booking.movieName;

    // LOAD EXISTING SHOW DATE
    selectShowDate(booking.showDate);

    // LOAD EXISTING SHOWTIME
    const existingTime = booking.showTime.substring(0, 5);
    selectShowTime(existingTime);

    document.getElementById("seatsBooked").value = booking.seatsBooked;

    document.getElementById("submitBtn").textContent = "Update Booking";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ==========================================
// DELETE BOOKING
// ==========================================

async function deleteBooking(id) {
    if (!confirm("Are you sure you want to delete this booking?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete booking.");
        }

        alert("Booking deleted successfully!");

        await loadBookings();

    } catch (error) {
        alert(error.message);
    }
}


// ==========================================
// RESET FORM
// ==========================================

function resetForm() {
    bookingForm.reset();

    document.getElementById("bookingId").value = "";
    document.getElementById("submitBtn").textContent = "Book Ticket";

    // RESET SHOW DATE
    showDateInput.value = "";
    customShowDateInput.value = "";

    dateButtons.forEach(button => {
        button.classList.remove("btn-primary");
        button.classList.add("btn-outline-primary");
    });

    selectedShowDateText.textContent = "Please select a show date.";

    // RESET SHOWTIME
    showTimeInput.value = "";

    showTimeButtons.forEach(button => {
        button.classList.remove("btn-primary");
        button.classList.add("btn-outline-primary");
    });

    selectedShowTimeText.textContent = "Please select a showtime.";
}
