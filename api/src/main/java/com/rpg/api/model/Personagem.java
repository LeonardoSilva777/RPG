package com.rpg.api.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "tb_personagem")
public class Personagem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_personagem")
    private Integer idPersonagem;

    @Column(name = "nome_perso", nullable = false, length = 50) //length: tamanho do texto é 50
    private String nomePerso;

    @Column(name = "idade_perso", nullable = false)
    private Integer idadePerso;

    @Enumerated(EnumType.STRING) //força o banco a salvar a palavra "masculina", "feminina" ao inves de 0 e 1 para ambos
    @Column(name = "sexo_perso")
    private Sexo sexoPerso;

    @ManyToOne //Muitos para Um, caso o usuário crie mais de 1 personagem com a mesma raça
    @JoinColumn(name = "fk_id_raca", nullable = false)
    private Raca raca;

    @OneToOne(cascade = CascadeType.ALL)
    //OneToOne: Um Para Um, cada personagem tem os seus próprios atributos
    /*Quando eu mandar salvar o Personagem, não vou precisar
     mandar o código salvar os Atributos primeiro para depois salvar o Personagem.*/
    @JoinColumn(name = "fk_id_atributo", nullable = false)
    private Atributo atributo;
}
