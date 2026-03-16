package com.blog.dto.auth;

public record AuthResponse(
    String token,
    UserResponse user
) {
}

