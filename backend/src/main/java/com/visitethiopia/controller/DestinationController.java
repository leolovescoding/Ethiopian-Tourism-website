package com.visitethiopia.controller;

import com.visitethiopia.dto.DestinationRequest;
import com.visitethiopia.dto.DestinationResponse;
import com.visitethiopia.dto.MessageResponse;
import com.visitethiopia.service.DestinationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/destinations")
@RequiredArgsConstructor
public class DestinationController {
    
    private final DestinationService destinationService;
    
    @GetMapping
    public ResponseEntity<List<DestinationResponse>> getAllDestinations() {
        return ResponseEntity.ok(destinationService.getAllDestinations());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<DestinationResponse> getDestinationById(@PathVariable Long id) {
        return ResponseEntity.ok(destinationService.getDestinationById(id));
    }
    
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<DestinationResponse> createDestination(
            @Valid @RequestBody DestinationRequest request) {
        return ResponseEntity.ok(destinationService.createDestination(request));
    }
    
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<DestinationResponse> updateDestination(
            @PathVariable Long id,
            @Valid @RequestBody DestinationRequest request) {
        return ResponseEntity.ok(destinationService.updateDestination(id, request));
    }
    
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<MessageResponse> deleteDestination(@PathVariable Long id) {
        destinationService.deleteDestination(id);
        return ResponseEntity.ok(new MessageResponse("Destination deleted successfully"));
    }
    
    @GetMapping("/search")
    public ResponseEntity<List<DestinationResponse>> searchDestinations(
            @RequestParam String keyword) {
        return ResponseEntity.ok(destinationService.searchDestinations(keyword));
    }
    
    @GetMapping("/category/{category}")
    public ResponseEntity<List<DestinationResponse>> getDestinationsByCategory(
            @PathVariable String category) {
        return ResponseEntity.ok(destinationService.getDestinationsByCategory(category));
    }
}
