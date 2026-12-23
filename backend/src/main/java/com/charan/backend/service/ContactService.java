package com.charan.backend.service;

import org.springframework.stereotype.Service;

import com.charan.backend.dto.ContactRequest;
import com.charan.backend.entity.Message;
import com.charan.backend.repository.MessageRepository;

@Service
public class ContactService {

    private final MessageRepository repository;

    public ContactService(MessageRepository repository) {
        this.repository = repository;
    }

    public void save(ContactRequest request) {
        Message m = new Message();
        m.setName(request.name().trim());
        m.setEmail(request.email().trim());
        m.setSubject(request.subject().trim());
        m.setMessage(request.message().trim());
        repository.save(m);
    }
}
