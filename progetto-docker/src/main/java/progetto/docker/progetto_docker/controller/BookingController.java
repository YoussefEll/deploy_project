package progetto.docker.progetto_docker.controller;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import progetto.docker.progetto_docker.dto.BookingRequest;
import progetto.docker.progetto_docker.models.Booking;
import progetto.docker.progetto_docker.models.Room;
import progetto.docker.progetto_docker.repository.RoomRepository;
import progetto.docker.progetto_docker.service.BookingService;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173") // Abilita React
public class BookingController {

    private final BookingService bookingService;
    private final RoomRepository roomRepository;

    public BookingController(BookingService bookingService, RoomRepository roomRepository) {
        this.bookingService = bookingService;
        this.roomRepository = roomRepository;
    }

    @GetMapping("/rooms")
    public List<Room> getRooms() {
        return roomRepository.findAll();
    }

    @GetMapping("/bookings")
    public List<Booking> getBookings() {
        return bookingService.getAllBookings();
    }

    @PostMapping("/bookings")
    @ResponseStatus(HttpStatus.CREATED)
    public Booking createBooking(@RequestBody BookingRequest request) {
        return bookingService.createBooking(request);
    }

    @DeleteMapping("/bookings/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteBooking(@PathVariable Long id) {
        bookingService.deleteBooking(id);
    }
}