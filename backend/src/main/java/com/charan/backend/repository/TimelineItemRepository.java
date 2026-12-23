package com.charan.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.charan.backend.entity.TimelineItem;

public interface TimelineItemRepository extends JpaRepository<TimelineItem, Long> {
}
