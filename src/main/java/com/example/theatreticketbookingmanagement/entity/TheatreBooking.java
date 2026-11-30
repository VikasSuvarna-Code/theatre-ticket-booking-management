package com.example.theatreticketbookingmanagement.entity;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "TheatreBookings")
public class TheatreBooking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "BookingID")
    private Integer bookingId;

    @NotBlank
    @Column(name = "CustomerName", nullable = false, length = 100)
    private String customerName;

    @NotBlank
    @Column(name = "MovieName", nullable = false, length = 100)
    private String movieName;

    @NotNull
    @Column(name = "ShowDate", nullable = false)
    private LocalDate showDate;

    @NotBlank
    @Column(name = "ShowTime", nullable = false, length = 20)
    private String showTime;

    @NotNull
    @Positive
    @Column(name = "SeatsBooked", nullable = false)
    private Integer seatsBooked;

    @Column(name = "TotalAmount", nullable = false,
            precision = 10, scale = 2)
    private BigDecimal totalAmount;

    public TheatreBooking() {
    }

    // Getters and Setters

    public Integer getBookingId() {
        return bookingId;
    }

    public void setBookingId(Integer bookingId) {
        this.bookingId = bookingId;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getMovieName() {
        return movieName;
    }

    public void setMovieName(String movieName) {
        this.movieName = movieName;
    }

    public LocalDate getShowDate() {
        return showDate;
    }

    public void setShowDate(LocalDate showDate) {
        this.showDate = showDate;
    }

    public String getShowTime() {
        return showTime;
    }

    public void setShowTime(String showTime) {
        this.showTime = showTime;
    }

    public Integer getSeatsBooked() {
        return seatsBooked;
    }

    public void setSeatsBooked(Integer seatsBooked) {
        this.seatsBooked = seatsBooked;
    }

    public BigDecimal getTotalAmount() {
        return totalAmount;
    }

    public void setTotalAmount(BigDecimal totalAmount) {
        this.totalAmount = totalAmount;
    }
}
