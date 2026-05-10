package com.estore.customer.service;

import com.estore.customer.dto.*;
import com.estore.customer.entity.Profile;
import com.estore.customer.entity.User;
import com.estore.customer.repository.ProfileRepository;
import com.estore.customer.repository.UserRepository;
import com.estore.shared.exception.BadRequestException;
import com.estore.shared.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final ProfileRepository profileRepository;

    @Transactional
    public UserResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Cet email est déjà utilisé");
        }

        User user = User.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .password(request.getPassword())
                .build();

        user = userRepository.save(user);

        Profile profile = Profile.builder()
                .user(user)
                .build();
        profileRepository.save(profile);
        user.setProfile(profile);

        return toUserResponse(user);
    }

    public UserResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new BadRequestException("Email ou mot de passe incorrect"));

        if (!user.getPassword().equals(request.getPassword())) {
            throw new BadRequestException("Email ou mot de passe incorrect");
        }

        return toUserResponse(user);
    }

    public UserResponse getUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Utilisateur introuvable avec l'id: " + id));
        return toUserResponse(user);
    }

    @Transactional
    public UserResponse updateProfile(Long userId, ProfileDto profileDto) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Utilisateur introuvable avec l'id: " + userId));

        Profile profile = profileRepository.findByUserId(userId)
                .orElseGet(() -> {
                    Profile p = new Profile();
                    p.setUser(user);
                    return p;
                });

        profile.setPhone(profileDto.getPhone());
        profile.setAddress(profileDto.getAddress());
        profile.setCity(profileDto.getCity());
        profile.setCountry(profileDto.getCountry());
        profileRepository.save(profile);
        user.setProfile(profile);

        return toUserResponse(user);
    }

    private UserResponse toUserResponse(User user) {
        ProfileDto profileDto = null;
        if (user.getProfile() != null) {
            profileDto = ProfileDto.builder()
                    .id(user.getProfile().getId())
                    .phone(user.getProfile().getPhone())
                    .address(user.getProfile().getAddress())
                    .city(user.getProfile().getCity())
                    .country(user.getProfile().getCountry())
                    .build();
        }

        return UserResponse.builder()
                .id(user.getId())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .email(user.getEmail())
                .profile(profileDto)
                .build();
    }
}
