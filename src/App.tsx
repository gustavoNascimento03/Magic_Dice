import { useState } from 'react';
import palavras from './data/palavras.json'; // 1. Importando JSON
import './App.css'; // Importando CSS

// Uma funçãozinha auxiliar pra pegar um item aleatório de uma lista
function sortearItem<T>(lista: T[]): T {
  const indiceAleatorio = Math.floor(Math.random() * lista.length);
  return lista[indiceAleatorio];
}

function App() {
  // 2. Usando useState para guardar as palavras sorteadas
  const [palavrasSorteadas, setPalavrasSorteadas] = useState({
    pergaminho: '???',
    magia: '???',
    atributos: '???',
    poder: '???',
    linguagem: '???',
  });

  // 3. A função que faz a mágica acontecer
  const handleSortearClick = () => {
    setPalavrasSorteadas({
      pergaminho: sortearItem(palavras.pergaminho),
      magia: sortearItem(palavras.magia),
      atributos: sortearItem(palavras.atributos),
      poder: sortearItem(palavras.poder),
      linguagem: sortearItem(palavras.linguagem),
    });
  };

  return (
    <main className="container">
      <div className="pergaminho">
        <h1>Olá Viajante!</h1>
        <p>
          Leia esse pergaminho de <span className="palavra-destacada">{palavrasSorteadas.pergaminho}</span>.
          <br />
          É uma magia <span className="palavra-destacada">{palavrasSorteadas.magia}</span>.
          <br />
          Com atributos de <span className="palavra-destacada">{palavrasSorteadas.atributos}</span>.
          <br />
          Essa magia é poderosa! É <span className="palavra-destacada">{palavrasSorteadas.poder}</span>.
          <br />
          O mago precisa saber falar <span className="palavra-destacada">{palavrasSorteadas.linguagem}</span>.
        </p>

        <button onClick={handleSortearClick}>Invocar Magia!</button>
      </div>
    </main>
  );
}

export default App;