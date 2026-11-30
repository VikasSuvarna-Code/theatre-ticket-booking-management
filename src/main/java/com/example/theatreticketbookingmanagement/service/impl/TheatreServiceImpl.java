
package com.example.theatreticketbookingmanagement.service.impl;

import com.example.theatreticketbookingmanagement.entity.TheatreBooking;
import com.example.theatreticketbookingmanagement.repository.TheatreRepository;
import com.example.theatreticketbookingmanagement.service.TheatreService;

import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
public class TheatreServiceImpl implements TheatreService {

    private static final BigDecimal UNIT_PRICE = BigDecimal.valueOf(150);

    private final TheatreRepository theatreRepository;

    public TheatreServiceImpl(TheatreRepository theatreRepository) {
        this.theatreRepository = theatreRepository;
    }

    @Override
    public List<TheatreBooking> getAllBookings() {
        return theatreRepository.findAll();
    }

    @Override
    public TheatreBooking getBookingById(Integer id) {
        return theatreRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Booking not found with ID: " + id));
    }

    @Override
    public TheatreBooking createBooking(TheatreBooking booking) {
        validateBooking(booking);
        calculateTotalAmount(booking);
        return theatreRepository.save(booking);
    }

    @Override
    public TheatreBooking updateBooking(Integer id, TheatreBooking booking) {
        TheatreBooking existingBooking = getBookingById(id);

        validateBooking(booking);

        existingBooking.setCustomerName(booking.getCustomerName());
        existingBooking.setMovieName(booking.getMovieName());
        existingBooking.setShowDate(booking.getShowDate());
        existingBooking.setShowTime(booking.getShowTime());
        existingBooking.setSeatsBooked(booking.getSeatsBooked());

        calculateTotalAmount(existingBooking);

        return theatreRepository.save(existingBooking);
    }

    @Override
    public void deleteBooking(Integer id) {
        TheatreBooking booking = getBookingById(id);
        theatreRepository.delete(booking);
    }

    @Override
    public List<TheatreBooking> getBookingsByDate(LocalDate showDate) {
        return theatreRepository.findByShowDate(showDate);
    }

    @Override
    public List<TheatreBooking> getBookingsByMovie(String movieName) {
        return theatreRepository.findByMovieNameIgnoreCase(movieName);
    }

    @Override
    public List<TheatreBooking> getBookingsByCustomer(String customerName) {
        return theatreRepository.findByCustomerNameIgnoreCase(customerName);
    }

    private void validateBooking(TheatreBooking booking) {

        if (booking.getSeatsBooked() == null || booking.getSeatsBooked() <= 0) {
            throw new IllegalArgumentException(
                    "Seats booked must be greater than zero.");
        }

        if (booking.getShowDate() == null) {
            throw new IllegalArgumentException(
                    "Show date is required.");
        }

        if (booking.getShowDate().isBefore(LocalDate.now())) {
            throw new IllegalArgumentException(
                    "Show date cannot be in the past.");
        }

        if (booking.getShowTime() == null ||
                !booking.getShowTime().matches("^(?:[01]\\d|2[0-3]):[0-5]\\d$")) {
            throw new IllegalArgumentException(
                    "Show time must be in HH:mm format (e.g. 19:30).");
        }
    }

    private void calculateTotalAmount(TheatreBooking booking) {
        BigDecimal total = UNIT_PRICE.multiply(
                BigDecimal.valueOf(booking.getSeatsBooked())
        );

        booking.setTotalAmount(total);
    }
}
