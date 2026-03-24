import { useState } from 'react'
import './App.css'
import Raca from './Raca/Raca.jsx';
import Personagem from './Personagem/Personagem.jsx';
import Atributos from './Atributos/Atributos.jsx';
import Resultado from './Resultado/Resultado.jsx';
import ListaPersonagens from './ListaPersonagens/ListaPersonagens.jsx';

export default function App() {
  const [telaAtual, setTelaAtual] = useState('home');
  const [passoAtual, setPassoAtual] = useState(1);

  const [personagemData, setPersonagemData] = useState({
    idPersonagem: null,
    raca: { idRaca: null, nome: '', imagemBase: '' },
    nomePerso: '',
    idadePerso: '',
    sexoPerso: 'Masculino',
    atributo: { atrForca: 5, atrVelocidade: 5, atrDefesa: 5, atrMana: 5, atrCarisma: 5 }
  });

  const avancarPasso = () => setPassoAtual(passoAtual + 1);
  const voltarPasso = () => setPassoAtual(passoAtual - 1);

  // Limpa tudo para criar um personagem do zero
  const iniciarCriacao = () => {
    setPassoAtual(1);
    setPersonagemData({
      idPersonagem: null,
      raca: { idRaca: null, nome: '', imagemBase: '' },
      nomePerso: '',
      idadePerso: '',
      sexoPerso: 'Masculino',
      atributo: { atrForca: 5, atrVelocidade: 5, atrDefesa: 5, atrMana: 5, atrCarisma: 5 }
    });
    setTelaAtual('criacao');
  };

  // --- FUNÇÃO DE EDIÇÃO ---
  const carregarEdicao = (persoExistente) => {
    setPersonagemData({
      idPersonagem: persoExistente.idPersonagem,
      nomePerso: persoExistente.nomePerso,
      idadePerso: persoExistente.idadePerso,
      sexoPerso: persoExistente.sexoPerso,
      raca: {
        idRaca: persoExistente.raca.idRaca,
        nome: persoExistente.raca.nome,
        imagemBase: ''
      },
      atributo: {
        atrForca: persoExistente.atributo.atrForca,
        atrVelocidade: persoExistente.atributo.atrVelocidade,
        atrDefesa: persoExistente.atributo.atrDef,
        atrMana: persoExistente.atributo.atrMana,
        atrCarisma: persoExistente.atributo.atrCarisma
      }
    });
    setPassoAtual(1);
    setTelaAtual('criacao');
  };

  const renderizarCriacao = () => {
    switch (passoAtual) {
      case 1: return <Raca data={personagemData} setData={setPersonagemData} avancar={avancarPasso} />;
      case 2: return <Personagem data={personagemData} setData={setPersonagemData} avancar={avancarPasso} voltar={voltarPasso} />;
      case 3: return <Atributos data={personagemData} setData={setPersonagemData} avancar={avancarPasso} voltar={voltarPasso} />;
      case 4: return <Resultado data={personagemData} voltar={voltarPasso} />;
      default: return <Raca data={personagemData} setData={setPersonagemData} avancar={avancarPasso} />;
    }
  };

  return (
    <div className="app-container">

      {telaAtual === 'home' && (
        <div className="menu-principal">
          <h1>🗡️ PERSONAGEM DE RPG 🛡️</h1>
          <h2>Bem-vindo aventureiro!</h2>
          <div className="botoes-menu">
            <button className="btn-menu iniciar" onClick={iniciarCriacao}>Criar Novo Personagem</button>
            <button className="btn-menu listar" onClick={() => setTelaAtual('lista')}>Meus Personagens</button>
          </div>
        </div>
      )}

      {telaAtual === 'criacao' && renderizarCriacao()}

      {/* tela lista */}
      {telaAtual === 'lista' && (
        <ListaPersonagens
          voltarParaHome={() => setTelaAtual('home')}
          aoEditar={carregarEdicao}
        />
      )}

    </div>
  );
}