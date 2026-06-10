<script lang="ts">
  import "../assets/styles/opçoes.css";
  import background2 from "./background.png";

  export let goBack: () => void;
  export let volume: number;
  export let language: "pt" | "en";

  function aumentarVolume() {
    if (volume < 1) {
      volume = parseFloat((volume + 0.1).toFixed(1)); 
      // parsefloat para garantir que o volume seja um número decimal e 
      // tofixed para evitar problemas de precisão e serve para casas decimais 
      // para evitar que o volume fique com muitos números decimais como 0.30000000000000004
      // retorna um string
    }
  }

  function diminuirVolume() {
    if (volume > 0) {
      volume = parseFloat((volume - 0.1).toFixed(1));
    }
  }

  function alternarIdioma() {
    if (language === "pt"){
      language = "en";
    } else {
      language = "pt";
    }
//    language = language === "pt" ? "en" : "pt"; (Forma resumida usando operador ternário)
  }
</script>

<div class="menu2">
  
  <img src={background2} alt="Background" class="background2" />

  <div class="menu-container1">
    
    <h2>{language === "pt" ? "OPÇÕES" : "OPTIONS"}</h2>

    <div class="option-group">
      <span class="label">Volume</span>
      <div class="volume-controls">
        <button class="pixel-btn sm" on:click={diminuirVolume}>-</button>
        <span class="volume-value">{Math.round(volume * 100)}%</span> 
        <button class="pixel-btn sm" on:click={aumentarVolume}>+</button>
      </div>
    </div>


    <div class="option-group">
      <button class="pixel-btn" on:click={alternarIdioma}>
        {language === "pt" ? "Português" : "English"} 
      </button>
    </div>
    
    <hr />

    <div class="option-group">
      <button class="pixel-btn" on:click={goBack}>
        {language === "pt" ? "Voltar" : "Back"}
      </button>
    </div>
  </div> 
</div>

// 「 ✦ IMPORTAÇÃO DE FONTE ✦ 」
<style>
  @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');
</style>

// O @import url é usado para importar a fonte "Press Start 2P" do Google Fonts
// que é uma fonte pixelada que combina com o estilo retrô do jogo.
// A propriedade display=swap garante que a fonte seja exibida imediatamente usando uma fonte de fallback
// e depois substituída pela fonte personalizada assim que ela for carregada
// evitando um atraso na renderização do texto.