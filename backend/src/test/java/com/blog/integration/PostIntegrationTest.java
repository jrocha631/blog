package com.blog.integration;

import com.fasterxml.jackson.databind.JsonNode;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

class PostIntegrationTest extends IntegrationTestBase {

    @BeforeEach
    void setUp() {
        clearDatabase();
    }

    @Test
    void listAndGetArePublic() throws Exception {
        String token = registerAndGetToken("author@example.com", "password123", "Author");

        String createPayload = """
            {
              "title": "First post",
              "content": "This is my first post content"
            }
            """;

        String createResponse = mockMvc.perform(post("/api/posts")
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + token)
                .contentType(MediaType.APPLICATION_JSON)
                .content(createPayload))
            .andExpect(status().isCreated())
            .andReturn()
            .getResponse()
            .getContentAsString();

        JsonNode created = objectMapper.readTree(createResponse);
        long id = created.get("id").asLong();

        mockMvc.perform(get("/api/posts"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].title").value("First post"));

        mockMvc.perform(get("/api/posts/{id}", id))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.title").value("First post"))
            .andExpect(jsonPath("$.authorName").value("Author"));
    }

    @Test
    void createUpdateDeleteRequiresAuthorToken() throws Exception {
        String authorToken = registerAndGetToken("author@example.com", "password123", "Author");
        String otherToken = registerAndGetToken("other@example.com", "password123", "Other");

        String createPayload = """
            {
              "title": "Post title",
              "content": "This is enough content for creation"
            }
            """;

        mockMvc.perform(post("/api/posts")
                .contentType(MediaType.APPLICATION_JSON)
                .content(createPayload))
            .andExpect(status().isForbidden());

        String createResponse = mockMvc.perform(post("/api/posts")
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + authorToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(createPayload))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.title").value("Post title"))
            .andReturn()
            .getResponse()
            .getContentAsString();

        long postId = objectMapper.readTree(createResponse).get("id").asLong();

        String updatePayload = """
            {
              "title": "Updated title",
              "content": "Updated content that still satisfies validation"
            }
            """;

        mockMvc.perform(put("/api/posts/{id}", postId)
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + otherToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(updatePayload))
            .andExpect(status().isForbidden());

        mockMvc.perform(put("/api/posts/{id}", postId)
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + authorToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(updatePayload))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.title").value("Updated title"));

        mockMvc.perform(delete("/api/posts/{id}", postId)
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + otherToken))
            .andExpect(status().isForbidden());

        mockMvc.perform(delete("/api/posts/{id}", postId)
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + authorToken))
            .andExpect(status().isNoContent());

        mockMvc.perform(get("/api/posts/{id}", postId))
            .andExpect(status().isNotFound());
    }
}

