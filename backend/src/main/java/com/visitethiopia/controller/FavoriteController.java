package com.visitethiopia.controller;

import com.visitethiopia.dto.FavoriteResponse;
import com.visitethiopia.dto.MessageResponse;
import com.visitethiopia.security.UserPrincipal;
import com.visitethiopia.service.FavoriteService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/favorites")
@RequiredArgsConstructor
public class FavoriteController {
    
    private final FavoriteService favoriteService;
    
    @PostMapping("/{destinationId}")
    public ResponseEntity<FavoriteResponse> addToFavorites(
            @PathVariable Long destinationId,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        return ResponseEntity.ok(favoriteService.addToFavorites(userPrincipal.getId(), destinationId));
    }
    
    @DeleteMapping("/{destinationId}")
    public ResponseEntity<MessageResponse> removeFromFavorites(
            @PathVariable Long destinationId,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        favoriteService.removeFromFavorites(userPrincipal.getId(), destinationId);
        return ResponseEntity.ok(new MessageResponse("Removed from favorites successfully"));
    }
    
    @GetMapping
    public ResponseEntity<List<FavoriteResponse>> getMyFavorites(
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        return ResponseEntity.ok(favoriteService.getUserFavorites(userPrincipal.getId()));
    }
    
    @GetMapping("/check/{destinationId}")
    public ResponseEntity<Boolean> isFavorite(
            @PathVariable Long destinationId,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        return ResponseEntity.ok(favoriteService.isFavorite(userPrincipal.getId(), destinationId));
    }
}
