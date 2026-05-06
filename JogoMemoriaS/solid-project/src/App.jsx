import { createSignal, For } from "solid-js";

const App = () => {
  const emojis = ['🍎', '🍎', '🚀', '🚀', '👾', '👾', '🎲', '🎲'];
  
  const [cartas, setCartas] = createSignal(
    emojis.sort(() => Math.random() - 0.5).map((emoji, id) => ({ id, emoji, revelada: false }))
  );
  
  const [escolhas, setEscolhas] = createSignal([]);
  const [bloqueado, setBloqueado] = createSignal(false);

  const jogar = (cartaClicada) => {
    const selecionadas = escolhas();
    
    if (bloqueado() || cartaClicada.revelada || selecionadas.length === 2) return;

    setCartas(prev => prev.map(c => c.id === cartaClicada.id ? { ...c, revelada: true } : c));
    
    if (selecionadas.length === 0) {
      setEscolhas([cartaClicada]);
    } else {
      setEscolhas([...selecionadas, cartaClicada]);
      const primeira = selecionadas[0];
      
      if (primeira.emoji !== cartaClicada.emoji) {
        setBloqueado(true);
        setTimeout(() => {
          setCartas(prev => prev.map(c => 
            (c.id === primeira.id || c.id === cartaClicada.id) ? { ...c, revelada: false } : c
          ));
          setEscolhas([]);
          setBloqueado(false);
        }, 800);
      } else {
        setEscolhas([]);
        if (cartas().every(c => c.revelada)) setTimeout(() => alert("Você venceu! 🎉"), 200);
      }
    }
  };

  return (
    <div style="display: flex; flex-direction: column; align-items: center; background: #222; min-height: 100vh; color: white; font-family: Arial;">
      <style>{`
        .tabuleiro { display: flex; flex-wrap: wrap; width: 450px; gap: 10px; justify-content: center; margin-top: 20px; }
        .carta { width: 100px; height: 100px; background: #555; display: flex; align-items: center; justify-content: center; font-size: 40px; cursor: pointer; border-radius: 10px; transition: 0.3s; }
        .revelada { background: white; color: black; }
      `}</style>

      <h1>Jogo da Memória</h1>
      <div class="tabuleiro">
        <For each={cartas()}>
          {(carta) => (
            <div 
              class="carta" 
              classList={{ revelada: carta.revelada }} 
              onClick={() => jogar(carta)}
            >
              {carta.revelada ? carta.emoji : "?"}
            </div>
          )}
        </For>
      </div>
      <button onClick={() => location.reload()} style="margin-top: 20px; padding: 10px; cursor: pointer;">Reiniciar</button>
    </div>
  );
};

export default App;