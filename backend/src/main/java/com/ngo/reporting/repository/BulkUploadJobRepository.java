package com.ngo.reporting.repository;

import com.ngo.reporting.entity.BulkUploadJob;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BulkUploadJobRepository extends JpaRepository<BulkUploadJob, String> {
}
