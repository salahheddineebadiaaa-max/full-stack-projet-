package com.estore.customer.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ProfileDto {
    private Long id;
    private String phone;
    private String address;
    private String city;
    private String country;
}
