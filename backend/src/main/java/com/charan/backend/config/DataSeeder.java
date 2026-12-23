package com.charan.backend.config;

import java.util.ArrayList;
import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.charan.backend.entity.Project;
import com.charan.backend.repository.ProjectRepository;

@Component
public class DataSeeder implements CommandLineRunner {

    private final ProjectRepository repository;

    public DataSeeder(ProjectRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) {
        if (repository.count() > 0) return;

        repository.save(project("eventsphere", "EventSphere", "Web apps", true, "Team of 12",
                "An event platform built with a team of 12 using Python, Django, and SQLite.",
                List.of("Python", "Django", "SQLite", "HTML", "CSS", "JavaScript"),
                "https://github.com/chitimireddyvarshitha-gif/event-discovery-platform"));

        repository.save(project("criminal-network-analysis", "Criminal Network Analysis", "Data and analysis", false, null,
                "Analyses relationships in criminal networks using a graph database.",
                List.of("Java", "Python", "PostgreSQL", "Neo4j"),
                "https://github.com/gurucharan-theja/Criminal_Network"));

        repository.save(project("charan-exe", "SHADOWMONARCH", "Full-stack", false, "In progress",
                "This portfolio. React and Tailwind today, with a Spring Boot and MySQL backend coming next.",
                List.of("React", "Tailwind CSS", "Spring Boot", "MySQL"),
                "https://github.com/gurucharan-theja/charan-exe"));
    }

    private Project project(String slug, String title, String category, boolean featured, String badge,
            String summary, List<String> stack, String repo) {
        Project p = new Project();
        p.setSlug(slug);
        p.setTitle(title);
        p.setCategory(category);
        p.setFeatured(featured);
        p.setBadge(badge);
        p.setSummary(summary);
        p.setStack(new ArrayList<>(stack));
        p.setRepo(repo);
        return p;
    }
}
