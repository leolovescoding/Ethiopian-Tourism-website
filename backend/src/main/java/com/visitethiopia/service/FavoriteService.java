package com.visitethiopia.service;

import com.visitethiopia.dto.DestinationResponse;
import com.visitethiopia.dto.FavoriteResponse;
import com.visitethiopia.model.Destination;
import com.visitethiopia.model.Favorite;
import com.visitethiopia.model.User;
import com.visitethiopia.repository.DestinationRepository;
import com.visitethiopia.repository.FavoriteRepository;
import com.visitethiopia.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class FavoriteService {
    
    private final FavoriteRepository favoriteRepository;
    private final UserRepository userRepository;
    private final DestinationRepository destinationRepository;
    
    @Transactional
    public FavoriteResponse addToFavorites(Long userId, Long destinationId) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new RuntimeException("User not found"));
        
        Destination destination = destinationRepository.findById(destinationId)
            .orElseThrow(() -> new RuntimeException("Destination not found"));
        
        if (favoriteRepository.existsByUserIdAndDestinationId(userId, destinationId)) {
            throw new RuntimeException("Destination is already in favorites");
        }
        
        Favorite favorite = Favorite.builder()
            .user(user)
            .destination(destination)
            .build();
        
        Favorite savedFavorite = favoriteRepository.save(favorite);
        return mapToResponse(savedFavorite);
    }
    
    @Transactional
    public void removeFromFavorites(Long userId, Long destinationId) {
        if (!favoriteRepository.existsByUserIdAndDestinationId(userId, destinationId)) {
            throw new RuntimeException("Destination is not in favorites");
        }
        
        favoriteRepository.deleteByUserIdAndDestinationId(userId, destinationId);
    }
    
    @Transactional(readOnly = true)
    public List<FavoriteResponse> getUserFavorites(Long userId) {
        return favoriteRepository.findByUserId(userId).stream()
            .map(this::mapToResponse)
            .collect(Collectors.toList());
    }
    
    @Transactional(readOnly = true)
    public boolean isFavorite(Long userId, Long destinationId) {
        return favoriteRepository.existsByUserIdAndDestinationId(userId, destinationId);
    }
    
    private FavoriteResponse mapToResponse(Favorite favorite) {
        Destination destination = favorite.getDestination();
        DestinationResponse destinationResponse = DestinationResponse.builder()
            .id(destination.getId())
            .name(destination.getName())
            .description(destination.getDescription())
            .location(destination.getLocation())
            .price(destination.getPrice())
            .imageUrl(destination.getImageUrl())
            .category(destination.getCategory())
            .createdAt(destination.getCreatedAt())
            .build();
        
        return FavoriteResponse.builder()
            .id(favorite.getId())
            .destination(destinationResponse)
            .createdAt(favorite.getCreatedAt())
            .build();
    }
}
