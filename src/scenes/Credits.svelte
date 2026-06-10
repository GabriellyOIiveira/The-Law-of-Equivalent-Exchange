<script lang="ts">
  import "../assets/styles/credits.css";
  import background2 from "./background.png";
  
  export let language: "pt" | "en";
  export let goBack: () => void; //retorna a função que nao recebe parametros e nao retorna nada
</script>

<div class="menu2">
  
  <img src={background2} alt="Background" class="background2" />

  <div class="menu-container2">
    
    <h2>{language === "pt" ? "CRÉDITOS" : "CREDITS"}</h2>

    <div class="option-group">
      <span class="label">
        {language === "pt" ? "Desenvolvimento" : "Development"}
      </span>

      <div class="credits-list">
        <p>Elcana</p>
        <p>Gabrielly</p>
        <p>Nathasha</p>
        <p>Shislayny</p>
        <p>Wesllan</p>
      </div>
    </div>

    <hr />

    <div class="option-group">
      <button class="pixel-btn" on:click={goBack}>
        {language === "pt" ? "Voltar" : "Back"}
      </button>
    </div>

  </div>
</div>

<style>
  @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');
</style>