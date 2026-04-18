package com.visitethiopia.service;

import com.visitethiopia.dto.BookingRequest;
import com.visitethiopia.dto.BookingResponse;
import com.visitethiopia.dto.DestinationResponse;
import com.visitethiopia.model.*;
import com.visitethiopia.repository.BookingRepository;
import com.visitethiopia.repository.DestinationRepository;
import com.visitethiopia.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BookingService {
    
    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;
    private final DestinationRepository destinationRepository;
    
    @Transactional
    public BookingResponse createBooking(Long userId, BookingRequest request) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new RuntimeException("User not found"));
        
        Destination destination = destinationRepository.findById(request.getDestinationId())
            .orElseThrow(() -> new RuntimeException("Destination not found"));
        
        // Validate dates
        if (request.getEndDate().isBefore(request.getStartDate())) {
            throw new RuntimeException("End date must be after start date");
        }
        
        // Calculate total price
        long days = ChronoUnit.DAYS.between(request.getStartDate(), request.getEndDate()) + 1;
        double totalPrice = days * destination.getPrice() * (request.getGuestCount() != null ? request.getGuestCount() : 1);
        
        Booking booking = Booking.builder()
            .user(user)
            .destination(destination)
            .startDate(request.getStartDate())
            .endDate(request.getEndDate())
            .guestCount(request.getGuestCount() != null ? request.getGuestCount() : 1)
            .totalPrice(totalPrice)
            .specialRequests(request.getSpecialRequests())
            .status(BookingStatus.PENDING)
            .build();
        
        Booking savedBooking = bookingRepository.save(booking);
        return mapToResponse(savedBooking);
    }
    
    @Transactional(readOnly = true)
    public List<BookingResponse> getUserBookings(Long userId) {
        return bookingRepository.findByUserId(userId).stream()
            .map(this::mapToResponse)
            .collect(Collectors.toList());
    }
    
    @Transactional(readOnly = true)
    public BookingResponse getBookingById(Long bookingId, Long userId) {
        Booking booking = bookingRepository.findById(bookingId)
            .orElseThrow(() -> new RuntimeException("Booking not found"));
        
        // Check if booking belongs to user or user is admin
        if (!booking.getUser().getId().equals(userId)) {
            throw new RuntimeException("Unauthorized access to booking");
        }
        
        return mapToResponse(booking);
    }
    
    @Transactional
    public BookingResponse cancelBooking(Long bookingId, Long userId) {
        Booking booking = bookingRepository.findById(bookingId)
            .orElseThrow(() -> new RuntimeException("Booking not found"));
        
        if (!booking.getUser().getId().equals(userId)) {
            throw new RuntimeException("Unauthorized access to booking");
        }
        
        if (booking.getStatus() == BookingStatus.CANCELLED) {
            throw new RuntimeException("Booking is already cancelled");
        }
        
        booking.setStatus(BookingStatus.CANCELLED);
        Booking updatedBooking = bookingRepository.save(booking);
        return mapToResponse(updatedBooking);
    }
    
    @Transactional(readOnly = true)
    public List<BookingResponse> getAllBookings() {
        return bookingRepository.findAll().stream()
            .map(this::mapToResponse)
            .collect(Collectors.toList());
    }
    
    @Transactional
    public BookingResponse updateBookingStatus(Long bookingId, BookingStatus status) {
        Booking booking = bookingRepository.findById(bookingId)
            .orElseThrow(() -> new RuntimeException("Booking not found"));
        
        booking.setStatus(status);
        Booking updatedBooking = bookingRepository.save(booking);
        return mapToResponse(updatedBooking);
    }
    
    private BookingResponse mapToResponse(Booking booking) {
        Destination destination = booking.getDestination();
        DestinationResponse destinationResponse = DestinationResponse.builder()
            .id(destination.getId())
            .name(destination.getName())
            .description(destination.getDescription())
            .location(destination.getLocation())
            .price(destination.getPrice())
            .imageUrl(destination.getImageUrl())
            .category(destination.getCategory())
            .build();
        
        return BookingResponse.builder()
            .id(booking.getId())
            .destination(destinationResponse)
            .startDate(booking.getStartDate())
            .endDate(booking.getEndDate())
            .status(booking.getStatus())
            .totalPrice(booking.getTotalPrice())
            .guestCount(booking.getGuestCount())
            .specialRequests(booking.getSpecialRequests())
            .createdAt(booking.getCreatedAt())
            .build();
    }
}
