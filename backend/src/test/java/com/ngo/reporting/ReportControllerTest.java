package com.ngo.reporting;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.ngo.reporting.dto.ReportRequestDTO;
import com.ngo.reporting.entity.NgoReport;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
public class ReportControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    public void testSubmitReport() throws Exception {
        ReportRequestDTO dto = new ReportRequestDTO();
        dto.setNgoId("NGO-TEST");
        dto.setMonth("2024-01");
        dto.setPeopleHelped(100);
        dto.setEventsConducted(5);
        dto.setFundsUtilized(5000.0);

        mockMvc.perform(post("/report")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(dto)))
                .andExpect(status().isOk());
    }
}
