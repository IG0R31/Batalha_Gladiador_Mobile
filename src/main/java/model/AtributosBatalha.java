package model;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import jakarta.validation.constraints.*;

import java.util.Random;

@Embeddable
public class AtributosBatalha{

    @Column(nullable = false)
    @NotNull
    @Positive
    private double forca;

    @Column(nullable = false)
    @NotNull
    @Positive
    private double agilidade;

    @Column(nullable = false)
    @NotNull
    @Positive
    private double stamina;

    private static final double FORCA_BASE =  100;
    private static final double AGILIDADE_BASE =  50;
    private static final double STAMINA_BASE =  75;

    //JPA precisa do construtor sem argumentos para recriar o objeto com os valores do banco
    public AtributosBatalha() {
    }

    public AtributosBatalha(Gladiador gladiador){
        double randomFactor = gladiador.getTierFactor();
        Random random = new Random();

        forca = (FORCA_BASE + (random.nextDouble(120))*randomFactor);
        agilidade = (AGILIDADE_BASE + (random.nextDouble(65))*randomFactor);
        stamina = (STAMINA_BASE + (random.nextDouble(80))*randomFactor);;
    }

    //getters and setters

    public double getForca(){return forca;}
    public void setForca(double forca){this.forca = forca;}

    public double getAgilidade(){return agilidade;}
    public void setAgilidade(double agilidade){this.agilidade = agilidade;}

    public double getStamina(){return stamina;}
    public void setStamina(double stamina){this.stamina = stamina;}

    //getters atributos resultados de razões

    public double getAtaque(){return (10+(forca*0.10));}
    public double getHealth(){return (500+(3*stamina));}
    public double getCritico(){return (0.10+(0.02*(agilidade/2)));}
    public double getStatSum(){return (forca + agilidade + stamina);}
}


//Os atributos são sorteados UMA vez, na criação do gladiador (tier define o fator).
//Depois disso o banco é a fonte da verdade: colunas forca/agilidade/stamina da tabela gladiador.