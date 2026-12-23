package com.charan.backend.service;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.charan.backend.dto.TimelineItemDto;
import com.charan.backend.repository.TimelineItemRepository;

@Service
public class ExperienceService {

    private final TimelineItemRepository repository;

    public ExperienceService(TimelineItemRepository repository) {
        this.repository = repository;
    }

    public List<TimelineItemDto> findAll() {
        return repository.findAll(Sort.by("position")).stream()
                .map(t -> new TimelineItemDto(t.getSlug(), t.getType(), t.getTitle(), t.getOrg(),
                        t.getPeriod(), t.getDetail(), List.copyOf(t.getPoints())))
                .toList();
    }
}
