package uel.br.batalha_gladiador;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.persistence.autoconfigure.EntityScan;
import org.springframework.boot.web.servlet.support.SpringBootServletInitializer;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication(scanBasePackages = {"uel.br.batalha_gladiador", "controller", "service"})
@EntityScan("model")
@EnableJpaRepositories("repository")
public class BatalhaGladiadorApplication extends SpringBootServletInitializer {
    public static void main(String[] args) {
        SpringApplication.run(BatalhaGladiadorApplication.class, args);
    }
}
