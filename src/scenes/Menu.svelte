<script lang="ts">

  // 「 ✦ IMPORTAÇÃO E EXPORTAÇÃO ✦ 」

  export let language: "pt" | "en";
  
  import "../assets/styles/menu.css";
  import { onMount, onDestroy } from "svelte";
  import background from "./background.png";
  import logo from "./logo.png";
  import themeMusic from "../music/theme.mp3";

  const music = new Audio(themeMusic);
  music.loop = true;
  
  //「 ✦ MENU ✦ 」
  export let openCredits: () => void;
  export let openOptions: () => void;
  export let startGame: () => void;

 const textos = {
    pt: ["NOVO JOGO", "CONTINUE", "OPÇÕES", "CRÉDITOS", "SAIR"],
    en: ["NEW GAME", "CONTINUE", "OPTIONS", "CREDITS", "EXIT"]
  };

  let selectedIndex = 0;
  $: menuOptions = textos[language];
  // EXECUTA A OPÇÃO ESCOLHIDA

  function selectOption() {

    const option = menuOptions[selectedIndex];

    switch(selectedIndex) {
      case 0: //(NOVO JOGO / NEW GAME)
        music.pause();
        startGame();
        break;

     case 1: //(CONTINUE)
        if (language === "pt") {
          alert("Sistema de save ainda não implementado.");
        } else {
          alert("Save system not implemented yet.");
        }
        break;

      case 2: // (OPÇÕES / OPTIONS)
        openOptions();
        break;

      case 3: // (CRÉDITOS / CREDITS)
        openCredits();
        break;
      case 4: // (SAIR / EXIT)
        window.close();
        break;
    }
  }

//「 ✦ CONTROLES DO TECLADO ✦ 」
// W, S, D, A para navegar e Enter para selecionar

 function handleKey(event: KeyboardEvent){
    startMusic();

    if(event.key === "ArrowDown"){
      selectedIndex++;
      if(selectedIndex >= menuOptions.length){
        selectedIndex = 0;
      }
    }

    if(event.key === "ArrowUp"){
      selectedIndex--;
      if(selectedIndex < 0){
        selectedIndex = menuOptions.length - 1;
      }
    }

    if(event.key === "Enter"){
      selectOption();
    }
  }

  onMount(() => {
  window.addEventListener("keydown", handleKey);
});

onDestroy(() => {
  window.removeEventListener("keydown", handleKey);
});

  let musicStarted = false;

  function startMusic(){
    if(!musicStarted){
      music.play();
      musicStarted = true;
    }
  }
</script>

<div class="menu">
  <img src={background} alt="Background" class="background">

  <img src={logo} alt="Logo" class="logo">

  <div class="menu-container">
    {#each menuOptions as option, index}
      <button
        class:selected={index === selectedIndex}
        class="menu-button"
        on:click={() => {  
          //Executa uma função quando clica, nesse caso, sera a função selectOption 
          selectedIndex = index;
          selectOption();
        }}
      >
        {option}
      </button>
    {/each}
  </div>
</div>
