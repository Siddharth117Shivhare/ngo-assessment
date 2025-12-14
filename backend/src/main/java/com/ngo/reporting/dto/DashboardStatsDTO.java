package com.ngo.reporting.dto;

import lombok.Data;
import lombok.AllArgsConstructor;

@Data
@AllArgsConstructor
public class DashboardStatsDTO {
    private String month;
    private int totalNgos;
    private int totalPeopleHelped;
    private int totalEventsConducted;
    private double totalFundsUtilized;
}
