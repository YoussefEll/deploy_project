package progetto.docker.repository;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import progetto.docker.models.Booking;

public interface BookingRepository extends JpaRepository<Booking, Long>{
	@Query("SELECT COUNT(b) > 0 FROM Booking b " +
	           "WHERE b.room.id = :roomId " +
	           "AND b.startTime < :endTime " +
	           "AND b.endTime > :startTime")
	    boolean existsOverlappingBooking(
	            @Param("roomId") Long roomId,
	            @Param("startTime") LocalDateTime startTime,
	            @Param("endTime") LocalDateTime endTime
	    );

	    List<Booking> findAllByOrderByStartTimeAsc();
}
