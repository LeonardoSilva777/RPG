import React from 'react';
import Style from './Personagem.module.css';

import imgAna from '../assets/img/Ana.jfif';
import imgAnao from '../assets/img/Anao.jfif';
import imgBruxa from '../assets/img/Bruxa.jfif';
import imgBruxo from '../assets/img/Bruxo.jfif';
import imgFada from '../assets/img/Fada.jfif';
import imgFadaM from '../assets/img/FadaM.jfif';
import imgHumana from '../assets/img/Humana.jfif';
import imgHumano from '../assets/img/Humano.jfif';

export default function Personagem({ data, setData, avancar, voltar }) {

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value
    });
  };

  const handleSexo = (sexoEscolhido) => {
    setData({
      ...data,
      sexoPerso: sexoEscolhido
    });
  };

  const validarEAvancar = () => {
    // .trim() tira os espaços em branco 
    if (data.nomePerso.trim() === '' || data.idadePerso === '') {
      alert("Por favor, preencha o Nome e a Idade do seu personagem para continuar!");
      return; // O return vazio faz a função parar aqui e não avançar a tela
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

  return (
    <div className={Style.personagemContainer}>
      
      <div className={Style.ladoEsquerdo}>
        <img 
          src={definirImagemPersonagem()} 
          alt={data.raca.nome} 
          className={Style.imagemDestaque} 
        />
      </div>

      <div className={Style.ladoDireito}>
        <h2 className={Style.titulo}>Criação do Personagem:</h2>
        
        <div className={Style.formularioCard}>
          
          <div className={Style.inputGroup}>
            <label>Nome:</label>
            <input 
              type="text" 
              name="nomePerso" 
              value={data.nomePerso} 
              onChange={handleChange}
              placeholder="Digite o nome..."
            />
          </div>

          <div className={Style.inputGroup}>
            <label>Idade:</label>
            <input 
              type="number" 
              name="idadePerso" 
              value={data.idadePerso} 
              onChange={handleChange}
              placeholder="Ex: 120"
            />
          </div>

          <div className={Style.sexoGroup}>
            <label>Sexo</label>
            <div className={Style.botoesSexo}>
              
              <div className={Style.opcaoSexo}>
                <div 
                  className={`${Style.quadradoSexo} ${data.sexoPerso === 'Masculino' ? Style.ativo : ''}`}
                  onClick={() => handleSexo('Masculino')}
                ></div>
                <span>M</span>
              </div>

              <div className={Style.opcaoSexo}>
                <div 
                  className={`${Style.quadradoSexo} ${data.sexoPerso === 'Feminino' ? Style.ativo : ''}`}
                  onClick={() => handleSexo('Feminino')}
                ></div>
                <span>F</span>
              </div>

            </div>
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