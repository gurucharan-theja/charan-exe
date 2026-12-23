package com.charan.backend.dto;

import java.util.List;

public record TimelineItemDto(
        String id,
        String type,
        String title,
        String org,
        String period,
        String detail,
        List<String> points) {
}
