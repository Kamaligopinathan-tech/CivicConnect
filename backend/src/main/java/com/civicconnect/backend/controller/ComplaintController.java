package com.civicconnect.backend.controller;

import com.civicconnect.backend.dto.ComplaintResponse;
import com.civicconnect.backend.entity.Complaint;
import com.civicconnect.backend.service.ComplaintService;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/complaints")
public class ComplaintController {

    private final ComplaintService complaintService;

    public ComplaintController(ComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    @PostMapping
    public ComplaintResponse createComplaint(
            @RequestBody Complaint complaint,
            Authentication authentication) {

        return complaintService.createComplaint(
                complaint,
                authentication.getName()
        );
    }

    @GetMapping("/my")
    public List<ComplaintResponse> getMyComplaints(
            Authentication authentication) {

        return complaintService.getUserComplaints(
                authentication.getName()
        );
    }

    @GetMapping("/all")
    public List<ComplaintResponse> getAllComplaints() {
        return complaintService.getAllComplaints();
    }

    @PutMapping("/{id}/status")
    public ComplaintResponse updateComplaintStatus(
            @PathVariable Long id,
            @RequestParam String status) {

        return complaintService.updateComplaintStatus(id, status);
    }
}
