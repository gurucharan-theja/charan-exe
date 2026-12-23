package com.charan.backend.dto;

import java.util.List;

public record SkillGroupDto(String id, String label, String blurb, List<SkillDto> skills) {
}
