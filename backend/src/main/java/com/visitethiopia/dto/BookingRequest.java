package com.visitethiopia.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

@Data
public class BookingRequest {
    @NotNull(message = "Destination ID is required")
    private Long destinationId;
    
    @NotNull(message = "Start date is required")
    private LocalDate startDate;
    
    @NotNull(message = "End date is required")
    private LocalDate endDate;
    
    @Min(value = 1, message = "Guest count must be at least 1")
    private Integer guestCount;
    
    private String specialRequests;
}
