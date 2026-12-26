package progetto.docker.progetto_docker;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.persistence.autoconfigure.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication(scanBasePackages = "progetto.docker")
@EntityScan(basePackages = "progetto.docker.progetto_docker.models")
@EnableJpaRepositories(basePackages = "progetto.docker.progetto_docker.repository") 
public class ProgettoDockerApplication {
	public static void main(String[] args) {
		SpringApplication.run(ProgettoDockerApplication.class, args);
	}

}
