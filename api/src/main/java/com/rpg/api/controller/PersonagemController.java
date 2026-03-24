package com.rpg.api.controller;

import com.rpg.api.model.Atributo;
import com.rpg.api.model.Personagem;
import com.rpg.api.model.Raca;
import com.rpg.api.repository.PersonagemRepository;
import com.rpg.api.repository.RacaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/personagens") //Endereço da rota
@CrossOrigin("*")
public class PersonagemController {

    @Autowired //Cria o repository automaticamente
    private PersonagemRepository personagemRepository;

    @Autowired
    private RacaRepository racaRepository;

    @PostMapping //criar
    //RequestBody envia os dados no corpo da requisição
    //pega o texto JSON que vem da internet e transforma automaticamente em um objeto Java.
    public Personagem criarPersonagem(@RequestBody Personagem personagem){

        //Pegando a raça no banco de dados para saber quais bonus de atributo tera
        Raca raca = racaRepository.findById(personagem.getRaca().getIdRaca()).get();
        personagem.setRaca(raca);

        //pega os atributos que o usuario escolheu
        Atributo atributos = personagem.getAtributo();

        //soma os atributos base do usuario com o bonus de raça que ele escolheu
        atributos.setAtrForca(atributos.getAtrForca() + raca.getBonusForca());
        atributos.setAtrVelocidade(atributos.getAtrVelocidade() + raca.getBonusVelocidade());
        atributos.setAtrDef(atributos.getAtrDef() + raca.getBonusDefesa());
        atributos.setAtrMana(atributos.getAtrMana() + raca.getBonusMana());
        atributos.setAtrCarisma(atributos.getAtrCarisma() + raca.getBonusCarisma());

        //salva no banco e retorna o personagem
        return  personagemRepository.save(personagem);
    }

    @GetMapping
    public List<Personagem> listarPersonagens() {
        return personagemRepository.findAll();
    }

    @DeleteMapping("/{id}")
    public void deletarPersonagem(@PathVariable Integer id) {
        personagemRepository.deleteById(id);
    }

}
