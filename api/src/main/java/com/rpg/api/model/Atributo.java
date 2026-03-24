package com.rpg.api.model;


import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "tb_atributos")
public class Atributo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) //cria o ID automatico
    @Column(name = "id_atributos")
    private Integer idAtributos;

    @Column(name = "atr_forca", nullable = false) //nullable: campo obrigatorio.
    private Integer atrForca;

    @Column(name = "atr_velocidade", nullable = false)
    private Integer atrVelocidade;

    @Column(name = "atr_def", nullable = false)
    private Integer atrDef;

    @Column(name = "atr_mana", nullable = false)
    private Integer atrMana;

    @Column(name = "atr_carisma", nullable = false)
    private Integer atrCarisma;
}
