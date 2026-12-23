package com.charan.backend.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.charan.backend.entity.Skill;
import com.charan.backend.entity.SkillGroup;
import com.charan.backend.repository.SkillGroupRepository;

@Component
public class SkillSeeder implements CommandLineRunner {

    private final SkillGroupRepository repository;

    public SkillSeeder(SkillGroupRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) {
        if (repository.count() > 0) return;

        repository.save(group(0, "languages", "Languages", "What I write most.",
                skill("Core Java", "My main language for backend work.", "using"),
                skill("Python", "Used for web backends and data analysis.", "using"),
                skill("C", "Programming fundamentals.", "using"),
                skill("JavaScript", "Used across interactive frontends and this portfolio.", "using")));

        repository.save(group(1, "frontend", "Frontend", "How I build what people see.",
                skill("HTML and CSS", "Layouts and responsive pages.", "using"),
                skill("Tailwind CSS", "Styles this portfolio.", "using"),
                skill("React", "Building this portfolio with it.", "learning")));

        repository.save(group(2, "backend", "Backend", "Servers, APIs and logic.",
                skill("Django", "Python web framework for backend APIs.", "using"),
                skill("Spring Boot", "Next on my roadmap for this portfolio.", "learning")));

        repository.save(group(3, "databases", "Databases", "Where the data lives.",
                skill("MySQL", "Relational data and SQL queries.", "using"),
                skill("SQLite", "Lightweight relational database for web apps.", "using")));

        repository.save(group(4, "tools", "Tools", "My daily workflow.",
                skill("Git and GitHub", "Version control for every project.", "using"),
                skill("VS Code", "My editor.", "using")));
    }

    private SkillGroup group(int position, String slug, String label, String blurb, Skill... skills) {
        SkillGroup g = new SkillGroup();
        g.setPosition(position);
        g.setSlug(slug);
        g.setLabel(label);
        g.setBlurb(blurb);
        for (int i = 0; i < skills.length; i++) {
            skills[i].setPosition(i);
            skills[i].setGroup(g);
            g.getSkills().add(skills[i]);
        }
        return g;
    }

    private Skill skill(String name, String note, String status) {
        Skill s = new Skill();
        s.setName(name);
        s.setNote(note);
        s.setStatus(status);
        return s;
    }
}
