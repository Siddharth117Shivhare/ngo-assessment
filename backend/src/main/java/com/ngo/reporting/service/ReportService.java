package com.ngo.reporting.service;

import com.ngo.reporting.dto.DashboardStatsDTO;
import com.ngo.reporting.dto.ReportRequestDTO;
import com.ngo.reporting.entity.NgoReport;
import com.ngo.reporting.repository.NgoReportRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
public class ReportService {

    @Autowired
    private NgoReportRepository ngoReportRepository;

    @Transactional
    public NgoReport submitReport(ReportRequestDTO request) {
        // Check for existing report (Idempotency)
        Optional<NgoReport> existing = ngoReportRepository.findByNgoIdAndMonth(request.getNgoId(), request.getMonth());

        NgoReport report;
        if (existing.isPresent()) {
            report = existing.get();
            // Update existing? Or just return? "Ensure ... not double counted"
            // Implementation choice: Update the values if resubmitted
            report.setPeopleHelped(request.getPeopleHelped());
            report.setEventsConducted(request.getEventsConducted());
            report.setFundsUtilized(request.getFundsUtilized());
        } else {
            report = new NgoReport();
            report.setNgoId(request.getNgoId());
            report.setMonth(request.getMonth());
            report.setPeopleHelped(request.getPeopleHelped());
            report.setEventsConducted(request.getEventsConducted());
            report.setFundsUtilized(request.getFundsUtilized());
        }

        return ngoReportRepository.save(report);
    }

    public DashboardStatsDTO getDashboardStats(String month) {
        Integer totalNgos = ngoReportRepository.countDistinctNgoIdByMonth(month);
        Integer totalPeople = ngoReportRepository.sumPeopleHelpedByMonth(month);
        Integer totalEvents = ngoReportRepository.sumEventsConductedByMonth(month);
        Double totalFunds = ngoReportRepository.sumFundsUtilizedByMonth(month);

        return new DashboardStatsDTO(
                month,
                totalNgos != null ? totalNgos : 0,
                totalPeople != null ? totalPeople : 0,
                totalEvents != null ? totalEvents : 0,
                totalFunds != null ? totalFunds : 0.0);
    }
}
