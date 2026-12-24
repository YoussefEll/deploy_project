package progetto.docker.progetto_docker;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.persistence.autoconfigure.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication
@EntityScan(basePackages = "progetto.docker.models")
@EnableJpaRepositories(basePackages = "progetto.docker.models")
public class ProgettoDockerApplication {
	public static void main(String[] args) {
		SpringApplication.run(ProgettoDockerApplication.class, args);
	}

}
