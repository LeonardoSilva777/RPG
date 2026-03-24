import React from 'react';
import Style from './Resultado.module.css';


import imgAna from '../assets/img/Ana.jfif';
import imgAnao from '../assets/img/Anao.jfif';
import imgBruxa from '../assets/img/Bruxa.jfif';
import imgBruxo from '../assets/img/Bruxo.jfif';
import imgFada from '../assets/img/Fada.jfif';
import imgFadaM from '../assets/img/FadaM.jfif';
import imgHumana from '../assets/img/Humana.jfif';
import imgHumano from '../assets/img/Humano.jfif';

export default function Resultado({ data, voltar }) {

  const definirImagemPersonagem = () => {
    const sexo = data.sexoPerso;
    const nomeRaca = data.raca.nome;

    if (nomeRaca === 'Anão') return sexo === 'Masculino' ? imgAnao : imgAna;
    if (nomeRaca === 'Humano') return sexo === 'Masculino' ? imgHumano : imgHumana;
    if (nomeRaca === 'Bruxa') return sexo === 'Masculino' ? imgBruxo : imgBruxa;
    if (nomeRaca === 'Fada') return sexo === 'Masculino' ? imgFadaM : imgFada;

    return data.raca.imagemBase;
  };

  //  Enviando pro java
  const salvarPersonagem = async () => {
    
   
    const personagemParaSalvar = {
      idPersonagem: data.idPersonagem, 
      
      nomePerso: data.nomePerso,
      idadePerso: parseInt(data.idadePerso),
      sexoPerso: data.sexoPerso,
      raca: {
        idRaca: data.raca.idRaca
      },
      atributo: {
        atrForca: data.atributo.atrForca,
        atrVelocidade: data.atributo.atrVelocidade,
        atrDef: data.atributo.atrDefesa, 
        atrMana: data.atributo.atrMana,
        atrCarisma: data.atributo.atrCarisma
      }
    };

    try {
      const resposta = await fetch('http://localhost:8080/personagens', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(personagemParaSalvar)
      });

      if (resposta.ok) {
        alert(data.idPersonagem ? "Aventureiro atualizado com sucesso! 🔄" : "Novo personagem salvo com sucesso! 🎉");
        
        // volta para a Home
        window.location.href = "/"; 
      } else {
        alert("Ops! O servidor retornou um erro ao tentar salvar.");
      }
    } catch (erro) {
      console.error("Erro na requisição:", erro);
      alert("Erro de conexão. O seu Java (Spring Boot) está rodando?");
    }
  };

  return (
    <div className={Style.resultadoContainer}>
      
      <div className={Style.ladoEsquerdo}>
        <img 
          src={definirImagemPersonagem()} 
          alt={data.raca.nome} 
          className={Style.imagemDestaque} 
        />
      </div>

      <div className={Style.ladoDireito}>
        <h2 className={Style.titulo}>
            {data.idPersonagem ? "Revisão da Edição:" : "Seu Personagem foi criado! :D"}
        </h2>
        
        <div className={Style.resumoCard}>
          <div className={Style.infoLinha}><strong>Nome:</strong> {data.nomePerso}</div>
          <div className={Style.infoLinha}><strong>Idade:</strong> {data.idadePerso}</div>
          <div className={Style.infoLinha}><strong>Sexo:</strong> {data.sexoPerso}</div>
          <div className={Style.infoLinha}><strong>Raça:</strong> {data.raca.nome}</div>
          
          <div className={Style.divisor}></div>
          <p className={Style.tituloAtributos}>Atributos Totais (com bônus):</p>
          
          <div className={Style.gridAtributos}>
            <div><strong>FOR:</strong> {data.atributo.atrForca}</div>
            <div><strong>VEL:</strong> {data.atributo.atrVelocidade}</div>
            <div><strong>DEF:</strong> {data.atributo.atrDefesa}</div>
            <div><strong>MAN:</strong> {data.atributo.atrMana}</div>
            <div><strong>CAR:</strong> {data.atributo.atrCarisma}</div>
          </div>
        </div>

        <div className={Style.navegacao}>
          <button className={Style.btnDelete} onClick={voltar}>Voltar/Editar</button>
          <button className={Style.btnSave} onClick={salvarPersonagem}>
              {data.idPersonagem ? "Confirmar Edição" : "Salvar"}
          </button>
        </div>

      </div>
    </div>
  );
}