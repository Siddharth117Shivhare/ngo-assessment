package com.ngo.reporting.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "ngo_reports", uniqueConstraints = {
        @UniqueConstraint(columnNames = { "ngo_id", "report_month" })
})
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NgoReport {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "ngo_id", nullable = false)
    private String ngoId;

    @Column(name = "report_month", nullable = false)
    private String month; // Format: YYYY-MM

    private int peopleHelped;
    private int eventsConducted;
    private double fundsUtilized;
}
