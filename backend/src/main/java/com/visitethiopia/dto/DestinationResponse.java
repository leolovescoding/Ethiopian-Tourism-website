package com.visitethiopia.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DestinationResponse {
    private Long id;
    private String name;
    private String description;
    private String location;
    private Double price;
    private String imageUrl;
    private String category;
    private LocalDateTime createdAt;
}
