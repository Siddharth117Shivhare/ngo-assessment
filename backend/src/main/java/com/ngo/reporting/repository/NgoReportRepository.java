package com.ngo.reporting.repository;

import com.ngo.reporting.entity.NgoReport;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface NgoReportRepository extends JpaRepository<NgoReport, Long> {
    Optional<NgoReport> findByNgoIdAndMonth(String ngoId, String month);

    List<NgoReport> findByMonth(String month);

    @Query("SELECT SUM(r.peopleHelped) FROM NgoReport r WHERE r.month = :month")
    Integer sumPeopleHelpedByMonth(@Param("month") String month);

    @Query("SELECT SUM(r.eventsConducted) FROM NgoReport r WHERE r.month = :month")
    Integer sumEventsConductedByMonth(@Param("month") String month);

    @Query("SELECT SUM(r.fundsUtilized) FROM NgoReport r WHERE r.month = :month")
    Double sumFundsUtilizedByMonth(@Param("month") String month);

    @Query("SELECT COUNT(DISTINCT r.ngoId) FROM NgoReport r WHERE r.month = :month")
    Integer countDistinctNgoIdByMonth(@Param("month") String month);
}
