import React from 'react';
import Style from './Raca.module.css'
import imgAnao from '../assets/img/Anao.jfif';
import imgHumano from '../assets/img/Humano.jfif';
import imgBruxa from '../assets/img/Bruxa.jfif';
import imgFada from '../assets/img/Fada.jfif';

export default function Raca({ data, setData, avancar }) {
  
  
  const racasDisponiveis = [
    {
      idRaca: 2, 
      nome: 'Anão',
      bonus: 'Defesa +2',
      historia: 'Um homem fiel e corajoso, mesmo baixo é duro na queda.',
      img: imgAnao
    },
    {
      idRaca: 1, 
      nome: 'Humano',
      bonus: 'Força +2',
      historia: 'Versáteis e ambiciosos, adaptam-se a qualquer situação.',
      img: imgHumano
    },
    {
      idRaca: 3, 
      nome: 'Bruxa',
      bonus: 'Mana +2',
      historia: 'Mestres das artes ocultas e feitiços milenares.',
      img: imgBruxa
    },
    {
      idRaca: 4, 
      nome: 'Fada',
      bonus: 'Velocidade +2',
      historia: 'Seres mágicos, ágeis e conectados com a natureza.',
      img: imgFada
    }
  ];

  // Função que roda quando o usuário clica em uma imagem
  const escolherRaca = (racaSelecionada) => {
    // 1. Salva a raça escolhida no App.jsx
    setData({
      ...data,
      raca: {
        idRaca: racaSelecionada.idRaca,
        nome: racaSelecionada.nome,
        imagemBase: racaSelecionada.img
      }
    });
    
    avancar();
  };

  return (
    <div className={Style.racaContainer}>
      <h2 className={Style.racaTitulo}>1. Selecione sua Raça:</h2>
      
      <div className={Style.racaGrid}>
        {racasDisponiveis.map((raca) => (
          <div 
            key={raca.idRaca} 
            className={Style.racaCard} 
            onClick={() => escolherRaca(raca)}
          >
            <img src={raca.img} alt={raca.nome} className={Style.racaImagem} />
            
            {/*só aparecer no Hover*/}
            <div className={Style.racaInfoHover}>
              <h3>Raça: {raca.nome}</h3>
              <p className={Style.bonus}>Bônus: {raca.bonus}</p>
              <p className={Style.historia}>História: {raca.historia}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}