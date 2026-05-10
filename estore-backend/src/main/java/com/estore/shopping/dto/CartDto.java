package com.estore.shopping.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
public class CartDto {
    private Long id;
    private Long userId;
    private LocalDateTime createdAt;
    private List<CartItemDto> items;
    private Double totalAmount;
}
