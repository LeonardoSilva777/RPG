import React, { useState, useEffect } from 'react';
import Style from './ListaPersonagens.module.css';


import imgAna from '../assets/img/Ana.jfif';
import imgAnao from '../assets/img/Anao.jfif';
import imgBruxa from '../assets/img/Bruxa.jfif';
import imgBruxo from '../assets/img/Bruxo.jfif';
import imgFada from '../assets/img/Fada.jfif';
import imgFadaM from '../assets/img/FadaM.jfif';
import imgHumana from '../assets/img/Humana.jfif';
import imgHumano from '../assets/img/Humano.jfif';


export default function ListaPersonagens({ voltarParaHome, aoEditar }) {
  const [personagens, setPersonagens] = useState([]);
  const [carregando, setCarregando] = useState(true);

  const buscarPersonagens = async () => {
    try {
      const resposta = await fetch('http://localhost:8080/personagens');
      if (resposta.ok) {
        const dados = await resposta.json();
        setPersonagens(dados);
      } else {
        console.error('Erro ao buscar os personagens');
      }
    } catch (erro) {
      console.error('Falha de conexão com a API:', erro);
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    buscarPersonagens();
  }, []);

  const deletarPersonagem = async (idParaDeletar) => {
    if (!window.confirm("Tem certeza que deseja deletar este aventureiro para sempre? ☠️")) {
      return;
    }

    try {
      const resposta = await fetch(`http://localhost:8080/personagens/${idParaDeletar}`, {
        method: 'DELETE',
      });

      if (resposta.ok) {
        setPersonagens(personagens.filter((perso) => perso.idPersonagem !== idParaDeletar));
        alert("Personagem mandado para o além com sucesso! 👻");
      } else {
        alert("Ops! O servidor não conseguiu deletar.");
      }
    } catch (erro) {
      console.error("Erro na requisição:", erro);
      alert("Erro de conexão com a API.");
    }
  };

  const descobrirImagem = (nomeRaca, sexo) => {
    if (nomeRaca === 'Anão') return sexo === 'Masculino' ? imgAnao : imgAna;
    if (nomeRaca === 'Humano') return sexo === 'Masculino' ? imgHumano : imgHumana;
    if (nomeRaca === 'Bruxa') return sexo === 'Masculino' ? imgBruxo : imgBruxa;
    if (nomeRaca === 'Fada') return sexo === 'Masculino' ? imgFadaM : imgFada;
    return imgAnao;
  };

  return (
    <div className={Style.listaContainer}>
      <header className={Style.header}>
        <button className={Style.btnVoltar} onClick={voltarParaHome}>
          Voltar ao Menu
        </button>
        <h1>Meus Personagens 📜</h1>
      </header>

      <main className={Style.gridPersonagens}>
        {carregando ? (
          <h2 style={{ color: 'white' }}>Carregando aventureiros...</h2>
        ) : personagens.length === 0 ? (
          <h2 style={{ color: 'white' }}>Nenhum personagem encontrado. Vá criar um!</h2>
        ) : (
          personagens.map((perso) => (
            <div key={perso.idPersonagem} className={Style.cardPerso}>

              <img
                src={descobrirImagem(perso.raca.nome, perso.sexoPerso)}
                alt={perso.nomePerso}
                className={Style.fotoPerso}
              />

              <div className={Style.infoPerso}>
                <h3>{perso.nomePerso}</h3>
                <p><strong>Raça:</strong> {perso.raca.nome}</p>
                <p><strong>Classe/Sexo:</strong> {perso.sexoPerso}</p>
                <p><strong>Idade:</strong> {perso.idadePerso}</p>
              </div>

              <div className={Style.acoesCard}>
                <button className={Style.btnEditar} onClick={() => aoEditar(perso)}>
                  Editar
                </button>

                <button className={Style.btnExcluir} onClick={() => deletarPersonagem(perso.idPersonagem)}>
                  Deletar
                </button>
              </div>

            </div>
          ))
        )}
      </main>
    </div>
  );
}