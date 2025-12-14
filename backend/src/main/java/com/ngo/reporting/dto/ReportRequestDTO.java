package com.ngo.reporting.dto;

import lombok.Data;

@Data
public class ReportRequestDTO {
    private String ngoId;
    private String month; // YYYY-MM
    private int peopleHelped;
    private int eventsConducted;
    private double fundsUtilized;
}
