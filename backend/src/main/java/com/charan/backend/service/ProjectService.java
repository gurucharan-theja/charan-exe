package com.charan.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.charan.backend.dto.ProjectDto;

@Service
public class ProjectService {

    public List<ProjectDto> findAll() {
        return List.of(
                new ProjectDto("eventsphere", "EventSphere", "Web apps", true, "Team of 12",
                        "An event platform built with a team of 12 using Python, Django, and SQLite.",
                        List.of("Python", "Django", "SQLite", "HTML", "CSS", "JavaScript"),
                        "https://github.com/chitimireddyvarshitha-gif/event-discovery-platform", null,
                        "", "", "", ""),
                new ProjectDto("criminal-network-analysis", "Criminal Network Analysis", "Data and analysis", false, null,
                        "Analyses relationships in criminal networks using a graph database.",
                        List.of("Java", "Python", "PostgreSQL", "Neo4j"),
                        "https://github.com/gurucharan-theja/Criminal_Network", null,
                        "", "", "", ""),
                new ProjectDto("charan-exe", "SHADOWMONARCH", "Full-stack", false, "In progress",
                        "This portfolio. React and Tailwind today, with a Spring Boot and MySQL backend coming next.",
                        List.of("React", "Tailwind CSS", "Spring Boot", "MySQL"),
                        "https://github.com/gurucharan-theja/charan-exe", null,
                        "", "", "", ""));
    }
}