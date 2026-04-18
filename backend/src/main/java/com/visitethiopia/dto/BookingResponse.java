package com.visitethiopia.dto;

import com.visitethiopia.model.BookingStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BookingResponse {
    private Long id;
    private DestinationResponse destination;
    private LocalDate startDate;
    private LocalDate endDate;
    private BookingStatus status;
    private Double totalPrice;
    private Integer guestCount;
    private String specialRequests;
    private LocalDateTime createdAt;
}
