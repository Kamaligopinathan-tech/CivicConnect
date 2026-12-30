package com.civicconnect.backend.service;

import com.civicconnect.backend.dto.ComplaintResponse;
import com.civicconnect.backend.entity.Complaint;
import com.civicconnect.backend.entity.User;
import com.civicconnect.backend.repository.ComplaintRepository;
import com.civicconnect.backend.repository.UserRepository;

import org.springframework.stereotype.Service;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

@Service
public class ComplaintService {

    private final ComplaintRepository complaintRepository;
    private final UserRepository userRepository;

    public ComplaintService(
            ComplaintRepository complaintRepository,
            UserRepository userRepository) {
        this.complaintRepository = complaintRepository;
        this.userRepository = userRepository;
    }

    private ComplaintResponse toResponse(Complaint complaint) {
        return new ComplaintResponse(
                complaint.getId(),
                complaint.getTitle(),
                complaint.getDescription(),
                complaint.getCategory(),
                complaint.getLocation(),
                complaint.getStatus(),
                complaint.getCreatedAt(),
                complaint.getUser().getId(),
                complaint.getUser().getName()
        );
    }

    public ComplaintResponse createComplaint(
        Complaint complaint, String email) {

    if (complaint.getTitle() == null ||
            complaint.getTitle().isBlank()) {
        throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST, "Title is required");
    }

    if (complaint.getDescription() == null ||
            complaint.getDescription().isBlank()) {
        throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST, "Description is required");
    }

    if (complaint.getCategory() == null ||
            complaint.getCategory().isBlank()) {
        throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST, "Category is required");
    }

    if (complaint.getLocation() == null ||
            complaint.getLocation().isBlank()) {
        throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST, "Location is required");
    }

    if (complaint.getDescription().length() > 2000) {
        throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Description must be under 2000 characters");
    }

    User user = userRepository.findByEmail(email)
            .orElseThrow(() ->
                new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found!"
                )
            );

    complaint.setUser(user);
    complaint.setStatus("PENDING");

    Complaint saved = complaintRepository.save(complaint);
    return toResponse(saved);
}

    public List<ComplaintResponse> getUserComplaints(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                    new ResponseStatusException(
                            HttpStatus.NOT_FOUND,
                            "User not found!"
                    )
                );

        return complaintRepository.findByUser(user)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public List<ComplaintResponse> getAllComplaints() {
        return complaintRepository.findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }

   public ComplaintResponse updateComplaintStatus(
        Long id, String status) {

    if (!List.of("PENDING", "IN_PROGRESS", "RESOLVED")
            .contains(status)) {
        throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Invalid complaint status!"
        );
    }

    Complaint complaint = complaintRepository.findById(id)
            .orElseThrow(() ->
                new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Complaint not found!"
                )
            );

    complaint.setStatus(status);

    Complaint saved = complaintRepository.save(complaint);
    return toResponse(saved);
}
}
