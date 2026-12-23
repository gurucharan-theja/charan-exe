package com.charan.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.charan.backend.entity.Project;

public interface ProjectRepository extends JpaRepository<Project, Long> {
}
