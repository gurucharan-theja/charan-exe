package com.charan.backend.service;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.charan.backend.dto.SkillDto;
import com.charan.backend.dto.SkillGroupDto;
import com.charan.backend.repository.SkillGroupRepository;

@Service
public class SkillService {

    private final SkillGroupRepository repository;

    public SkillService(SkillGroupRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public List<SkillGroupDto> findAll() {
        return repository.findAll(Sort.by("position")).stream()
                .map(g -> new SkillGroupDto(g.getSlug(), g.getLabel(), g.getBlurb(),
                        g.getSkills().stream()
                                .map(s -> new SkillDto(s.getName(), s.getNote(), s.getStatus()))
                                .toList()))
                .toList();
    }
}
