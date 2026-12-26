package progetto.docker.progetto_docker.models;

import jakarta.persistence.*;

@Entity
@Table(name = "rooms")
public class Room {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@Column(nullable = false, unique = true)
	private String name;

	private int capacity;
	private boolean hasProjector;

	public Room() {
	}

	public Room(String name, int capacity, boolean hasProjector) {
		this.name = name;
		this.capacity = capacity;
		this.hasProjector = hasProjector;
	}

	public Long getId() {
		return id;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public int getCapacity() {
		return capacity;
	}

	public void setCapacity(int capacity) {
		this.capacity = capacity;
	}

	public boolean isHasProjector() {
		return hasProjector;
	}

	public void setHasProjector(boolean hasProjector) {
		this.hasProjector = hasProjector;
	}
}
