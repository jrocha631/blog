package com.blog.integration;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

class AuthIntegrationTest extends IntegrationTestBase {

    @BeforeEach
    void setUp() {
        clearDatabase();
    }

    @Test
    void registerReturnsTokenAndUser() throws Exception {
        String payload = """
            {
              "email": "alice@example.com",
              "password": "password123",
              "displayName": "Alice"
            }
            """;

        mockMvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(payload))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.token").isString())
            .andExpect(jsonPath("$.user.email").value("alice@example.com"))
            .andExpect(jsonPath("$.user.displayName").value("Alice"))
            .andExpect(jsonPath("$.user.role").value("USER"));
    }

    @Test
    void duplicateRegisterReturnsConflict() throws Exception {
        registerAndGetToken("alice@example.com", "password123", "Alice");

        String payload = """
            {
              "email": "alice@example.com",
              "password": "password123",
              "displayName": "Alice 2"
            }
            """;

        mockMvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(payload))
            .andExpect(status().isConflict())
            .andExpect(jsonPath("$.message").value("Email already exists"));
    }

    @Test
    void loginReturnsTokenForValidCredentials() throws Exception {
        registerAndGetToken("alice@example.com", "password123", "Alice");

        String payload = """
            {
              "email": "alice@example.com",
              "password": "password123"
            }
            """;

        mockMvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(payload))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.token").isString())
            .andExpect(jsonPath("$.user.email").value("alice@example.com"));
    }

    @Test
    void loginFailsForInvalidCredentials() throws Exception {
        registerAndGetToken("alice@example.com", "password123", "Alice");

        String payload = """
            {
              "email": "alice@example.com",
              "password": "wrong-password"
            }
            """;

        mockMvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(payload))
            .andExpect(status().isUnauthorized());
    }

    @Test
    void meRequiresTokenAndReturnsUser() throws Exception {
        String token = registerAndGetToken("alice@example.com", "password123", "Alice");

        mockMvc.perform(get("/api/auth/me"))
            .andExpect(status().isForbidden());

        mockMvc.perform(get("/api/auth/me")
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + token))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.email").value("alice@example.com"))
            .andExpect(jsonPath("$.displayName").value("Alice"));
    }
}

