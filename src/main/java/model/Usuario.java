package model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.*;
import com.fasterxml.jackson.annotation.JsonProperty;

@Entity
@Table(name = "usuario")
public class Usuario {

    //não sei se vai querer manter 1000 ou mais como default, depende muito como vai querer deixar para a montagem de Gladiadores.
    //A tela do usuário mostra "Montar personagem (250 Créditos)", então o início precisa cobrir o custo.
    public static final int CREDITOS_INICIAIS = 1000;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    @NotBlank(message="O nome é obrigatório")
    @Size(max = 100,message="O tamanho máximo é 100 caracteres")
    private String nome;

    @Column(nullable = false, unique = true, length = 150)
    @Email (message = "Email inválido.")
    @NotBlank(message="O e-mail é obrigatório")
    @Size(max = 150,message="O tamanho máximo é 150 caracteres")
    private String email;

    @Column(nullable = false, length = 150)
    @NotBlank(message = "Senha é obrigatório")
    @Size(max = 150,message = "A senha pode ter no máximo 150 caracteres")
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    private String senha;

    @Column(nullable = false)
    @PositiveOrZero(message="Os créditos não podem ser negativos.")
    private int creditos;

    //Construtor sem argumentos: usado pelo Thymeleaf (formulário) e pelo JPA (carregar do banco)
    public Usuario() {
        this.creditos = CREDITOS_INICIAIS;
    }

    public Usuario(String nome, String email, String senha) {
        this();
        this.nome = nome;
        this.email = email;
        this.senha = senha;
    }

    //getters e setters
    public Long getId(){ return id; }
    public void setId(Long id){ this.id = id; }

    public String getNome(){ return nome; }
    public void setNome(String nome){ this.nome = nome; }

    public String getEmail(){ return email; }
    public void setEmail(String email){ this.email = email; }

    public String getSenha(){ return senha; }
    public void setSenha(String senha){ this.senha = senha; }

    public int getCreditos(){ return creditos; }
    public void setCreditos(int creditos){ this.creditos = creditos; }
}