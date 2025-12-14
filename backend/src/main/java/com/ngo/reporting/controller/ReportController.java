package com.ngo.reporting.controller;

import com.ngo.reporting.dto.ReportRequestDTO;
import com.ngo.reporting.entity.BulkUploadJob;
import com.ngo.reporting.entity.NgoReport;
import com.ngo.reporting.service.BulkUploadService;
import com.ngo.reporting.service.ReportService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;

@RestController
@CrossOrigin(origins = "http://localhost:5173") // Allow React Frontend
public class ReportController {

    @Autowired
    private ReportService reportService;

    @Autowired
    private BulkUploadService bulkUploadService;

    @PostMapping("/report")
    public ResponseEntity<NgoReport> submitReport(@RequestBody ReportRequestDTO request) {
        NgoReport report = reportService.submitReport(request);
        return ResponseEntity.ok(report);
    }

    @PostMapping("/reports/upload")
    public ResponseEntity<Map<String, String>> uploadReports(@RequestParam("file") MultipartFile file) {
        if (file.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "File is empty"));
        }

        // Create Job
        BulkUploadJob job = bulkUploadService.createJob();

        // Start Async Process
        bulkUploadService.processBulkUpload(job.getId(), file);

        return ResponseEntity.ok(Map.of("jobId", job.getId(), "message", "Upload processing started"));
    }

    @GetMapping("/job-status/{jobId}")
    public ResponseEntity<BulkUploadJob> getJobStatus(@PathVariable String jobId) {
        BulkUploadJob job = bulkUploadService.getJob(jobId);
        if (job == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(job);
    }
}
