import React from 'react';
import Style from './Atributos.module.css';

import imgAna from '../assets/img/Ana.jfif';
import imgAnao from '../assets/img/Anao.jfif';
import imgBruxa from '../assets/img/Bruxa.jfif';
import imgBruxo from '../assets/img/Bruxo.jfif';
import imgFada from '../assets/img/Fada.jfif';
import imgFadaM from '../assets/img/FadaM.jfif';
import imgHumana from '../assets/img/Humana.jfif';
import imgHumano from '../assets/img/Humano.jfif';

export default function Atributos({ data, setData, avancar, voltar }) {

  const PONTOS_TOTAIS = 15;
  const ATRIBUTO_MAXIMO = 16;
  const ATRIBUTO_MINIMO = 5;

  const calcularPontosGastos = () => {
    const { atrForca, atrVelocidade, atrDefesa, atrMana, atrCarisma } = data.atributo;
    return (atrForca - 5) + (atrVelocidade - 5) + (atrDefesa - 5) + (atrMana - 5) + (atrCarisma - 5);
  };

  const pontosDisponiveis = PONTOS_TOTAIS - calcularPontosGastos();

  //adiciona ou remove pontos
  const alterarAtributo = (nomeDoAtributo, operacao) => {
    const valorAtual = data.atributo[nomeDoAtributo];

    if (operacao === 'somar') {
      if (pontosDisponiveis > 0 && valorAtual < ATRIBUTO_MAXIMO) {
        setData({
          ...data,
          atributo: { ...data.atributo, [nomeDoAtributo]: valorAtual + 1 }
        });
      }
    } 

    else if (operacao === 'subtrair') {
      if (valorAtual > ATRIBUTO_MINIMO) {
        setData({
          ...data,
          atributo: { ...data.atributo, [nomeDoAtributo]: valorAtual - 1 }
        });
      }
    }
  };


  const validarEAvancar = () => {
    if (pontosDisponiveis > 0) {
      alert(`Distribua todos os seus pontos! Ainda faltam ${pontosDisponiveis}.`);
      return;
    }
    avancar();
  };


  const definirImagemPersonagem = () => {
    const sexo = data.sexoPerso;
    const nomeRaca = data.raca.nome;

    if (nomeRaca === 'Anão') return sexo === 'Masculino' ? imgAnao : imgAna;
    if (nomeRaca === 'Humano') return sexo === 'Masculino' ? imgHumano : imgHumana;
    if (nomeRaca === 'Bruxa') return sexo === 'Masculino' ? imgBruxo : imgBruxa;
    if (nomeRaca === 'Fada') return sexo === 'Masculino' ? imgFadaM : imgFada;

    return data.raca.imagemBase;
  };

  // Array para desenhar os botões na tela sem repetir código
  const listaAtributos = [
    { label: 'FOR', chave: 'atrForca' },
    { label: 'VEL', chave: 'atrVelocidade' },
    { label: 'DEF', chave: 'atrDefesa' },
    { label: 'MAN', chave: 'atrMana' },
    { label: 'CAR', chave: 'atrCarisma' }
  ];

  return (
    <div className={Style.atributosContainer}>
      
      <div className={Style.ladoEsquerdo}>
        <img 
          src={definirImagemPersonagem()} 
          alt={data.raca.nome} 
          className={Style.imagemDestaque} 
        />
      </div>

      <div className={Style.ladoDireito}>
        <h2 className={Style.titulo}>Atributos do Seu Personagem:</h2>
        
        <div className={Style.formularioCard}>
          <div className={Style.pontosHeader}>
            <h3>Pontos Disponíveis: <span className={pontosDisponiveis === 0 ? Style.zerado : ''}>{pontosDisponiveis}</span></h3>
          </div>

          <div className={Style.listaAtributos}>
            {listaAtributos.map((attr) => (
              <div key={attr.chave} className={Style.linhaAtributo}>
                <span className={Style.labelAtributo}>{attr.label}:</span>
                
                <div className={Style.controles}>
                  <button 
                    className={Style.btnAjuste} 
                    onClick={() => alterarAtributo(attr.chave, 'subtrair')}
                    disabled={data.atributo[attr.chave] === ATRIBUTO_MINIMO}
                  >
                    -
                  </button>
                  
                  <span className={Style.valorAtributo}>{data.atributo[attr.chave]}</span>
                  
                  <button 
                    className={Style.btnAjuste} 
                    onClick={() => alterarAtributo(attr.chave, 'somar')}
                    disabled={pontosDisponiveis === 0 || data.atributo[attr.chave] === ATRIBUTO_MAXIMO}
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

        <div className={Style.navegacao}>
          <button className={Style.btnVoltar} onClick={voltar}>Voltar</button>
          <button className={Style.btnAvancar} onClick={validarEAvancar}>Próximo</button>
        </div>

      </div>
    </div>
  );
}