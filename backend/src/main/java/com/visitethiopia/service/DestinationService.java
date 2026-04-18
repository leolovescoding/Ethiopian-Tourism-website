package com.visitethiopia.service;

import com.visitethiopia.dto.DestinationRequest;
import com.visitethiopia.dto.DestinationResponse;
import com.visitethiopia.model.Destination;
import com.visitethiopia.repository.DestinationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DestinationService {
    
    private final DestinationRepository destinationRepository;
    
    @Transactional(readOnly = true)
    public List<DestinationResponse> getAllDestinations() {
        return destinationRepository.findAll().stream()
            .map(this::mapToResponse)
            .collect(Collectors.toList());
    }
    
    @Transactional(readOnly = true)
    public DestinationResponse getDestinationById(Long id) {
        Destination destination = destinationRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Destination not found with id: " + id));
        return mapToResponse(destination);
    }
    
    @Transactional
    public DestinationResponse createDestination(DestinationRequest request) {
        Destination destination = Destination.builder()
            .name(request.getName())
            .description(request.getDescription())
            .location(request.getLocation())
            .price(request.getPrice())
            .imageUrl(request.getImageUrl())
            .category(request.getCategory())
            .build();
        
        Destination savedDestination = destinationRepository.save(destination);
        return mapToResponse(savedDestination);
    }
    
    @Transactional
    public DestinationResponse updateDestination(Long id, DestinationRequest request) {
        Destination destination = destinationRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Destination not found with id: " + id));
        
        destination.setName(request.getName());
        destination.setDescription(request.getDescription());
        destination.setLocation(request.getLocation());
        destination.setPrice(request.getPrice());
        destination.setImageUrl(request.getImageUrl());
        destination.setCategory(request.getCategory());
        
        Destination updatedDestination = destinationRepository.save(destination);
        return mapToResponse(updatedDestination);
    }
    
    @Transactional
    public void deleteDestination(Long id) {
        if (!destinationRepository.existsById(id)) {
            throw new RuntimeException("Destination not found with id: " + id);
        }
        destinationRepository.deleteById(id);
    }
    
    @Transactional(readOnly = true)
    public List<DestinationResponse> searchDestinations(String keyword) {
        return destinationRepository.findByNameContainingIgnoreCase(keyword).stream()
            .map(this::mapToResponse)
            .collect(Collectors.toList());
    }
    
    @Transactional(readOnly = true)
    public List<DestinationResponse> getDestinationsByCategory(String category) {
        return destinationRepository.findByCategory(category).stream()
            .map(this::mapToResponse)
            .collect(Collectors.toList());
    }
    
    private DestinationResponse mapToResponse(Destination destination) {
        return DestinationResponse.builder()
            .id(destination.getId())
            .name(destination.getName())
            .description(destination.getDescription())
            .location(destination.getLocation())
            .price(destination.getPrice())
            .imageUrl(destination.getImageUrl())
            .category(destination.getCategory())
            .createdAt(destination.getCreatedAt())
            .build();
    }
}
