<script lang="ts">
  import Menu from "./scenes/Menu.svelte";
  import Credits from "./scenes/Credits.svelte";
  import Options from "./scenes/Options.svelte";
  import Cutscene from "./scenes/Cutscene.svelte";

  let currentScene: "menu" | "cutscene" | "game" | "credits" | "options" = "menu";

  // 「 ✦ ESTADOS GLOBAIS DO JOGO ✦ 」
  let volume: number = 0.1; // Começa em 10%
  let language: "pt" | "en" = "pt";

  let audioPlayer: HTMLAudioElement;
  
   function startGame() {
  (document.activeElement as HTMLElement)?.blur();
  currentScene = "cutscene";
}
  // 🎬 2. Quando a história acaba (ou clica no botão da C8), começa o jogo real
  function endCutscene() {
  console.log("END CUTSCENE");
  currentScene = "game";
}

  function openCredits() {
    currentScene = "credits";
  }

  function openOptions() {
    currentScene = "options";
  }

  function goMenu() {
    currentScene = "menu";
  }
</script>

<audio 
  src="./music/theme.mp3" 
  autoplay 
  loop 
  bind:this={audioPlayer}
></audio>

{#if currentScene === "menu"}

  <Menu
    {startGame}
    {openCredits}
    {openOptions}
    {language}
  />
{:else if currentScene === "cutscene"}
  <Cutscene
    onCutsceneEnd={endCutscene}
    {language}
  />
{:else if currentScene === "credits"}

  <Credits goBack={goMenu} {language} />

{:else if currentScene === "options"}

  <Options
    goBack={goMenu}
    bind:volume
    bind:language
  />
                  
{/if}

