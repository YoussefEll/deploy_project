package progetto.docker.dto;

import java.time.LocalDateTime;

public record BookingRequest(
        Long roomId,
        String title,
        String organizerName,
        LocalDateTime startTime,
        LocalDateTime endTime
) {}