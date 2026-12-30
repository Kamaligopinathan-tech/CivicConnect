package com.civicconnect.backend.repository;

import com.civicconnect.backend.entity.Complaint;
import com.civicconnect.backend.entity.User;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ComplaintRepository
        extends JpaRepository<Complaint, Long> {

    List<Complaint> findByUser(User user);

}
