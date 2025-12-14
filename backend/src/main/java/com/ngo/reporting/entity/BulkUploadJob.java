package com.ngo.reporting.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "bulk_upload_jobs")
@Data
public class BulkUploadJob {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Enumerated(EnumType.STRING)
    private JobStatus status;

    private int totalRecords;
    private int processedRecords;
    private int successCount;
    private int failureCount;

    @Column(length = 5000)
    private String errorLog; // Store simple error messages

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
        this.status = JobStatus.PENDING;
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}
