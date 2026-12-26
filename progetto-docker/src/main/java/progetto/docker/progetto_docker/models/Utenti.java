package progetto.docker.progetto_docker.models; // Assicurati che corrisponda al tuo pacchetto

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "utenti") // Questo sarà il nome della tabella nel database
public class Utenti {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY) // ID Auto-incrementale
	private Long id;

	private String nome;
	private String email;

	// Costruttore vuoto obbligatorio per Hibernate
	public Utenti() {
	}

	// Getter e Setter
	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getNome() {
		return nome;
	}

	public void setNome(String nome) {
		this.nome = nome;
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}
}
