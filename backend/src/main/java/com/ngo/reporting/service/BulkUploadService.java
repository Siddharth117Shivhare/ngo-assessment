package com.ngo.reporting.service;

import com.ngo.reporting.dto.ReportRequestDTO;
import com.ngo.reporting.entity.BulkUploadJob;
import com.ngo.reporting.entity.JobStatus;
import com.ngo.reporting.repository.BulkUploadJobRepository;
import com.opencsv.CSVReader;
import com.opencsv.exceptions.CsvValidationException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.UUID;

@Service
public class BulkUploadService {

    @Autowired
    private BulkUploadJobRepository jobRepository;

    @Autowired
    private ReportService reportService;

    public BulkUploadJob createJob() {
        BulkUploadJob job = new BulkUploadJob();
        job.setId(UUID.randomUUID().toString());
        return jobRepository.save(job);
    }

    public BulkUploadJob getJob(String jobId) {
        return jobRepository.findById(jobId).orElse(null);
    }

    @Async
    public void processBulkUpload(String jobId, MultipartFile file) {
        BulkUploadJob job = jobRepository.findById(jobId).orElse(null);
        if (job == null)
            return;

        job.setStatus(JobStatus.PROCESSING);
        jobRepository.save(job);

        int processed = 0;
        int success = 0;
        int failure = 0;
        StringBuilder errorLog = new StringBuilder();

        try (BufferedReader reader = new BufferedReader(new InputStreamReader(file.getInputStream()));
                CSVReader csvReader = new CSVReader(reader)) {

            String[] header = csvReader.readNext(); // Skip header
            String[] line;

            // Basic estimation of total records if possible, otherwise we just track
            // processed
            // Here we assume unknown total or we could count lines first but that requires
            // reading twice.
            // For simplicity, we just update total as we go or leave it 0 if unknown.

            while ((line = csvReader.readNext()) != null) {
                processed++;
                try {
                    // Expected format: NgoId, Month, PeopleHelped, EventsConducted, FundsUtilized
                    if (line.length < 5)
                        throw new IllegalArgumentException("Insufficient columns");

                    ReportRequestDTO dto = new ReportRequestDTO();
                    dto.setNgoId(line[0]);
                    dto.setMonth(line[1]);
                    dto.setPeopleHelped(Integer.parseInt(line[2]));
                    dto.setEventsConducted(Integer.parseInt(line[3]));
                    dto.setFundsUtilized(Double.parseDouble(line[4]));

                    reportService.submitReport(dto);
                    success++;
                } catch (Exception e) {
                    failure++;
                    if (errorLog.length() < 4000) {
                        errorLog.append("Row ").append(processed).append(": ").append(e.getMessage()).append("; ");
                    }
                }

                // Update job progress periodically
                if (processed % 10 == 0) {
                    job.setProcessedRecords(processed);
                    job.setSuccessCount(success);
                    job.setFailureCount(failure);
                    jobRepository.save(job);
                }
            }

            job.setStatus(JobStatus.COMPLETED);
            job.setTotalRecords(processed); // At end we know total
            job.setProcessedRecords(processed);
            job.setSuccessCount(success);
            job.setFailureCount(failure);
            job.setErrorLog(errorLog.toString());

        } catch (IOException | CsvValidationException e) {
            job.setStatus(JobStatus.FAILED);
            job.setErrorLog("Fatal error reading CSV: " + e.getMessage());
        } finally {
            jobRepository.save(job);
        }
    }
}
