package com.ngo.reporting.controller;

import com.ngo.reporting.dto.DashboardStatsDTO;
import com.ngo.reporting.service.ReportService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class DashboardController {

    @Autowired
    private ReportService reportService;

    @GetMapping("/dashboard")
    public ResponseEntity<DashboardStatsDTO> getDashboardStats(@RequestParam("month") String month) {
        // month format YYYY-MM
        DashboardStatsDTO stats = reportService.getDashboardStats(month);
        return ResponseEntity.ok(stats);
    }
}
