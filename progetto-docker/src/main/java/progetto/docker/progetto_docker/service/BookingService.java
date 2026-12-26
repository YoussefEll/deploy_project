package progetto.docker.progetto_docker.service;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import progetto.docker.progetto_docker.dto.BookingRequest;
import progetto.docker.progetto_docker.models.Booking;
import progetto.docker.progetto_docker.models.Room;
import progetto.docker.progetto_docker.repository.BookingRepository;
import progetto.docker.progetto_docker.repository.RoomRepository;

import java.util.List;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final RoomRepository roomRepository;

    public BookingService(BookingRepository bookingRepository, RoomRepository roomRepository) {
        this.bookingRepository = bookingRepository;
        this.roomRepository = roomRepository;
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAllByOrderByStartTimeAsc();
    }

    @Transactional
    public Booking createBooking(BookingRequest request) {
        if (!request.endTime().isAfter(request.startTime())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "L'ora di fine deve essere successiva all'inizio.");
        }

        Room room = roomRepository.findById(request.roomId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Sala non trovata."));

        boolean isBusy = bookingRepository.existsOverlappingBooking(
                room.getId(), request.startTime(), request.endTime()
        );

        if (isBusy) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "La sala è già prenotata in questa fascia oraria!");
        }

        Booking booking = new Booking();
        booking.setRoom(room);
        booking.setTitle(request.title());
        booking.setOrganizerName(request.organizerName());
        booking.setStartTime(request.startTime());
        booking.setEndTime(request.endTime());

        return bookingRepository.save(booking);
    }

    public void deleteBooking(Long id) {
        bookingRepository.deleteById(id);
    }
}
