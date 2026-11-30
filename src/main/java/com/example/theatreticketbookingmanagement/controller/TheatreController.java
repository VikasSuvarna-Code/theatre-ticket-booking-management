
package com.example.theatreticketbookingmanagement.controller;

import com.example.theatreticketbookingmanagement.entity.TheatreBooking;
import com.example.theatreticketbookingmanagement.service.TheatreService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/v1/theatre-bookings")
@CrossOrigin(origins = "*")
public class TheatreController {

    private final TheatreService theatreService;

    public TheatreController(TheatreService theatreService) {
        this.theatreService = theatreService;
    }

    @GetMapping
    public ResponseEntity<List<TheatreBooking>> getAllBookings() {
        return ResponseEntity.ok(theatreService.getAllBookings());
    }

    @GetMapping("/{id}")
    public ResponseEntity<TheatreBooking> getBookingById(
            @PathVariable Integer id) {
        return ResponseEntity.ok(theatreService.getBookingById(id));
    }

    @PostMapping
    public ResponseEntity<TheatreBooking> createBooking(
            @Valid @RequestBody TheatreBooking booking) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(theatreService.createBooking(booking));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TheatreBooking> updateBooking(
            @PathVariable Integer id,
            @Valid @RequestBody TheatreBooking booking) {
        return ResponseEntity.ok(
                theatreService.updateBooking(id, booking));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBooking(
            @PathVariable Integer id) {
        theatreService.deleteBooking(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/reports/date")
    public ResponseEntity<List<TheatreBooking>> getBookingsByDate(
            @RequestParam LocalDate showDate) {
        return ResponseEntity.ok(
                theatreService.getBookingsByDate(showDate));
    }

    @GetMapping("/reports/movie")
    public ResponseEntity<List<TheatreBooking>> getBookingsByMovie(
            @RequestParam String movieName) {
        return ResponseEntity.ok(
                theatreService.getBookingsByMovie(movieName));
    }

    @GetMapping("/reports/customer")
    public ResponseEntity<List<TheatreBooking>> getBookingsByCustomer(
            @RequestParam String customerName) {
        return ResponseEntity.ok(
                theatreService.getBookingsByCustomer(customerName));
    }
}
