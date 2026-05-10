package com.estore.billing.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
public class OrderDto {
    private Long id;
    private Long userId;
    private String userFullName;
    private LocalDateTime orderDate;
    private Double totalAmount;
    private String status;
    private List<OrderItemDto> items;
}
