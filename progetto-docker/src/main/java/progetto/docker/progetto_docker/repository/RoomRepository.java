package progetto.docker.progetto_docker.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import progetto.docker.progetto_docker.models.Room;

public interface RoomRepository extends JpaRepository<Room, Long> {
}
