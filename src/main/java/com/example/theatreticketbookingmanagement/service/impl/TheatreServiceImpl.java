package com.example.theatreticketbookingmanagement.service.impl;

import com.example.theatreticketbookingmanagement.entity.TheatreBooking;
import com.example.theatreticketbookingmanagement.repository.TheatreRepository;
import com.example.theatreticketbookingmanagement.service.TheatreService;

import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Set;

@Service
public class TheatreServiceImpl implements TheatreService {

    private final TheatreRepository theatreRepository;

    // Available ticket prices
    private static final Set<BigDecimal> ALLOWED_PRICES = Set.of(
            BigDecimal.valueOf(250),
            BigDecimal.valueOf(180),
            BigDecimal.valueOf(120)
    );

    // Available showtimes
    private static final Set<String> ALLOWED_SHOWTIMES = Set.of(
            "10:00",
            "12:30",
            "15:30",
            "18:30",
            "21:30"
    );

    // Available movies
    private static final Set<String> ALLOWED_MOVIES = Set.of(
            "Kantara",
            "Pushpa 2",
            "3 Idiots",
            "KGF 2",
            "12th Fail"
    );


    // Constructor injection
    public TheatreServiceImpl(TheatreRepository theatreRepository) {
        this.theatreRepository = theatreRepository;
    }


    // Get all bookings
    @Override
    public List<TheatreBooking> getAllBookings() {

        return theatreRepository.findAll();

    }


    // Get booking by ID
    @Override
    public TheatreBooking getBookingById(Integer id) {

        return theatreRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Booking not found with ID: " + id)
                );

    }


    // Create booking
    @Override
    public TheatreBooking createBooking(TheatreBooking booking) {

        validateBooking(booking);

        calculateTotalAmount(booking);

        return theatreRepository.save(booking);

    }


    // Update booking
    @Override
    public TheatreBooking updateBooking(Integer id, TheatreBooking booking) {

        TheatreBooking existingBooking = getBookingById(id);

        validateBooking(booking);

        existingBooking.setCustomerName(booking.getCustomerName());

        existingBooking.setMovieName(booking.getMovieName());

        existingBooking.setShowDate(booking.getShowDate());

        existingBooking.setShowTime(booking.getShowTime());

        existingBooking.setTicketPrice(booking.getTicketPrice());

        existingBooking.setSeatsBooked(booking.getSeatsBooked());

        calculateTotalAmount(existingBooking);

        return theatreRepository.save(existingBooking);

    }


    // Delete booking
    @Override
    public void deleteBooking(Integer id) {

        TheatreBooking booking = getBookingById(id);

        theatreRepository.delete(booking);

    }


    // Get bookings by date
    @Override
    public List<TheatreBooking> getBookingsByDate(LocalDate date) {

        return theatreRepository.findByShowDate(date);

    }


    // Get bookings by movie
    @Override
    public List<TheatreBooking> getBookingsByMovie(String movieName) {

        return theatreRepository.findByMovieNameIgnoreCase(movieName);

    }


    // Get bookings by customer
    @Override
    public List<TheatreBooking> getBookingsByCustomer(String customerName) {

        return theatreRepository.findByCustomerNameIgnoreCase(customerName);

    }


    // Validate booking details
    private void validateBooking(TheatreBooking booking) {

        if (booking.getCustomerName() == null ||
                !booking.getCustomerName().matches("^[A-Za-z]+$")) {

            throw new IllegalArgumentException(
                    "Customer name must contain letters only"
            );

        }

        if (booking.getMovieName() == null ||
                !ALLOWED_MOVIES.contains(booking.getMovieName())) {

            throw new IllegalArgumentException(
                    "Please select a valid movie"
            );

        }

        if (booking.getShowDate() == null ||
                booking.getShowDate().isBefore(LocalDate.now())) {

            throw new IllegalArgumentException(
                    "Show date cannot be in the past"
            );

        }

        if (booking.getShowTime() == null ||
                !ALLOWED_SHOWTIMES.contains(booking.getShowTime())) {

            throw new IllegalArgumentException(
                    "Please select a valid showtime"
            );

        }

        if (booking.getTicketPrice() == null ||
                !ALLOWED_PRICES.contains(booking.getTicketPrice())) {

            throw new IllegalArgumentException(
                    "Please select a valid ticket price"
            );

        }

        if (booking.getSeatsBooked() == null ||
                booking.getSeatsBooked() <= 0) {

            throw new IllegalArgumentException(
                    "Number of seats must be greater than zero"
            );

        }

    }


    // Calculate total amount
    private void calculateTotalAmount(TheatreBooking booking) {

        BigDecimal totalAmount = booking.getTicketPrice().multiply(
                BigDecimal.valueOf(booking.getSeatsBooked())
        );

        booking.setTotalAmount(totalAmount);

    }

}