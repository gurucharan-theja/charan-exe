package com.charan.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.charan.backend.entity.Certificate;

public interface CertificateRepository extends JpaRepository<Certificate, Long> {
}
