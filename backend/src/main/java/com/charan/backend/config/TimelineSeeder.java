package com.charan.backend.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.charan.backend.entity.TimelineItem;
import com.charan.backend.repository.TimelineItemRepository;

@Component
public class TimelineSeeder implements CommandLineRunner {

    private final TimelineItemRepository repository;

    public TimelineSeeder(TimelineItemRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) {
        if (repository.count() > 0) return;

        repository.save(item(0, "mits", "Education", "B.Tech, Computer Science Engineering",
                "Madanapalle Institute of Technology & Science (MITS)", null, "CGPA 8.33"));

        repository.save(item(1, "fullstack-java", "Focus", "Full Stack Java Development",
                "Java · Spring Boot · React · MySQL", null,
                "Building full-stack Java projects with REST APIs, relational databases, and modern React frontends."));
    }

    private TimelineItem item(int position, String slug, String type, String title, String org,
            String period, String detail) {
        TimelineItem t = new TimelineItem();
        t.setPosition(position);
        t.setSlug(slug);
        t.setType(type);
        t.setTitle(title);
        t.setOrg(org);
        t.setPeriod(period);
        t.setDetail(detail);
        return t;
    }
}
