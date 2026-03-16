package com.blog.dto.post;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record PostRequest(
    @NotBlank @Size(min = 3, max = 200) String title,
    @NotBlank @Size(min = 10, max = 5000) String content
) {
}

