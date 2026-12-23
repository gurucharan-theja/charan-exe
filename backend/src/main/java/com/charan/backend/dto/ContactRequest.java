package com.charan.backend.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ContactRequest(
        @NotBlank(message = "Enter your name.")
        @Size(max = 100, message = "Name is too long.")
        String name,

        @NotBlank(message = "Enter your email address.")
        @Email(message = "Enter a valid email address.")
        @Size(max = 150, message = "Email is too long.")
        String email,

        @NotBlank(message = "Enter a subject.")
        @Size(max = 150, message = "Subject is too long.")
        String subject,

        @NotBlank(message = "Write a message.")
        @Size(min = 10, max = 5000, message = "Write between 10 and 5000 characters.")
        String message) {
}
