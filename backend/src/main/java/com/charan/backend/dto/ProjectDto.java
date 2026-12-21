package com.charan.backend.dto;

import java.util.List;

public record ProjectDto(
        String slug,
        String title,
        String category,
        boolean featured,
        String badge,
        String summary,
        List<String> stack,
        String repo,
        String live,
        String problem,
        String approach,
        String challenges,
        String result) {
}