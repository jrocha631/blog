package com.blog.dto.auth;

import com.blog.domain.AppUser;
import com.blog.domain.Role;

public record UserResponse(
    Long id,
    String email,
    String displayName,
    Role role
) {

    public static UserResponse from(AppUser user) {
        return new UserResponse(user.getId(), user.getEmail(), user.getDisplayName(), user.getRole());
    }
}

