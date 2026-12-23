package com.charan.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.charan.backend.entity.Message;

public interface MessageRepository extends JpaRepository<Message, Long> {
}
