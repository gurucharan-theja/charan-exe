package com.charan.backend.service;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.charan.backend.dto.ProjectDto;
import com.charan.backend.entity.Project;
import com.charan.backend.repository.ProjectRepository;

@Service
public class ProjectService {

    private final ProjectRepository repository;

    public ProjectService(ProjectRepository repository) {
        this.repository = repository;
    }

    public List<ProjectDto> findAll() {
        return repository.findAll(Sort.by("id")).stream().map(this::toDto).toList();
    }

    private ProjectDto toDto(Project p) {
        return new ProjectDto(p.getSlug(), p.getTitle(), p.getCategory(), p.isFeatured(), p.getBadge(),
                p.getSummary(), List.copyOf(p.getStack()), p.getRepo(), p.getLive(),
                p.getProblem(), p.getApproach(), p.getChallenges(), p.getResult());
    }
}