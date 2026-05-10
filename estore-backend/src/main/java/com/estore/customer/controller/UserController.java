package com.estore.customer.controller;

import com.estore.customer.dto.ProfileDto;
import com.estore.customer.dto.UserResponse;
import com.estore.customer.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping("/{id}")
    public ResponseEntity<UserResponse> getUser(@PathVariable Long id) {
        return ResponseEntity.ok(userService.getUserById(id));
    }

    @PutMapping("/{id}/profile")
    public ResponseEntity<UserResponse> updateProfile(@PathVariable Long id, @RequestBody ProfileDto profileDto) {
        return ResponseEntity.ok(userService.updateProfile(id, profileDto));
    }
}
