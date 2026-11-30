
package com.example.theatreticketbookingmanagement.service;

import com.example.theatreticketbookingmanagement.entity.TheatreBooking;

import java.time.LocalDate;
import java.util.List;

public interface TheatreService {

    List<TheatreBooking> getAllBookings();

    TheatreBooking getBookingById(Integer id);

    TheatreBooking createBooking(TheatreBooking booking);

    TheatreBooking updateBooking(Integer id, TheatreBooking booking);

    void deleteBooking(Integer id);

    List<TheatreBooking> getBookingsByDate(LocalDate showDate);

    List<TheatreBooking> getBookingsByMovie(String movieName);

    List<TheatreBooking> getBookingsByCustomer(String customerName);
}
