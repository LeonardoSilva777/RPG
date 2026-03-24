package com.rpg.api.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.Generated;

import java.math.BigDecimal;

@Data
@Entity
@Table(name = "tb_raca")
public class Raca {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column
    private Integer idRaca;

    @Column(nullable = false, length = 50)
    private String nome;

    @Column(name = "bonus_forca")
    private Integer bonusForca = 0;

    @Column(name = "bonus_velocidade")
    private  Integer bonusVelocidade = 0;

    @Column(name = "bonus_defesa")
    private Integer bonusDefesa = 0;

    @Column(name = "bonus_mana")
    private  Integer bonusMana = 0;

    @Column(name = "bonus_carisma")
    private Integer bonusCarisma = 0;

    @Column(name = "altura_maxima", precision = 3, scale = 2)
    private BigDecimal alturaMaxima;

    @Column(name = "imagem_url")
    private String imagemUrl;

}
