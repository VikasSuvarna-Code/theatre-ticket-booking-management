
const API_URL = "/api/v1/theatre-bookings";

const bookingForm = document.getElementById("bookingForm");
const bookingTableBody = document.getElementById("bookingTableBody");

document.addEventListener("DOMContentLoaded", loadBookings);

// CREATE AND UPDATE BOOKING
bookingForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const bookingId = document.getElementById("bookingId").value;

    const customerName = document.getElementById("customerName").value.trim();
    const movieName = document.getElementById("movieName").value.trim();
    const showDate = document.getElementById("showDate").value;
    const showTime = document.getElementById("showTime").value;
    const seats = Number(document.getElementById("seatsBooked").value);

    // VALIDATION
    if (!customerName || !movieName) {
        alert("Customer name and movie name are required.");
        return;
    }

    if (!showDate || !showTime) {
        alert("Please select both show date and time.");
        return;
    }

    if (!Number.isInteger(seats) || seats <= 0) {
        alert("Please enter a valid number of seats.");
        return;
    }

    // Validate date without timezone conversion
    const today = new Date();
    const localToday = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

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

// DISPLAY ALL BOOKINGS
async function loadBookings() {
    await fetchAndDisplay(API_URL);
}

// COMMON FETCH AND DISPLAY FUNCTION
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

// SEARCH BY DATE
async function filterByDate() {
    const date = document.getElementById("filterDate").value;

    if (!date) {
        alert("Please select a date.");
        return;
    }

    await fetchAndDisplay(
        `${API_URL}/reports/date?showDate=${encodeURIComponent(date)}`
    );
}

// SEARCH BY MOVIE
async function filterByMovie() {
    const movie = document.getElementById("filterMovie").value.trim();

    if (!movie) {
        alert("Please enter a movie name.");
        return;
    }

    await fetchAndDisplay(
        `${API_URL}/reports/movie?movieName=${encodeURIComponent(movie)}`
    );
}


// SEARCH BY DATE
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

// SEARCH BY MOVIE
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

// SEARCH BY CUSTOMER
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


// EDIT BOOKING
function editBooking(booking) {
    document.getElementById("bookingId").value = booking.bookingId;
    document.getElementById("customerName").value = booking.customerName;
    document.getElementById("movieName").value = booking.movieName;
    document.getElementById("showDate").value = booking.showDate;
    document.getElementById("showTime").value = booking.showTime;
    document.getElementById("seatsBooked").value = booking.seatsBooked;

    document.getElementById("submitBtn").textContent = "Update Booking";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// DELETE BOOKING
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

// RESET FORM
function resetForm() {
    bookingForm.reset();

    document.getElementById("bookingId").value = "";
    document.getElementById("submitBtn").textContent = "Book Ticket";
}
