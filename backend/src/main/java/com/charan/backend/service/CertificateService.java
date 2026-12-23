package com.charan.backend.service;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.charan.backend.dto.CertificateDto;
import com.charan.backend.repository.CertificateRepository;

@Service
public class CertificateService {

    private final CertificateRepository repository;

    public CertificateService(CertificateRepository repository) {
        this.repository = repository;
    }

    public List<CertificateDto> findAll() {
        return repository.findAll(Sort.by("position")).stream()
                .map(c -> new CertificateDto(c.getTitle(), c.getIssuer(), c.getIssuedOn(), c.getCredentialUrl()))
                .toList();
    }
}
