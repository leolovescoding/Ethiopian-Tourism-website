package com.visitethiopia.repository;

import com.visitethiopia.model.Booking;
import com.visitethiopia.model.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByUserId(Long userId);
    List<Booking> findByUserIdAndStatus(Long userId, BookingStatus status);
    List<Booking> findByDestinationId(Long destinationId);
    List<Booking> findByStatus(BookingStatus status);
}
