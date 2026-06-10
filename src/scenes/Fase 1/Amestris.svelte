<script lang="ts">
  import { createEventDispatcher } from 'svelte';

  const dispatch = createEventDispatcher();

  let currentDialog = "";
  let mostrarEscolhas = false;
  let falouComWinry = false;

  // Falas dos NPCs
  const dialogs = {
    mercador:
      "Esse lugar não é seguro. A criatura assume formas humanas.",

    soldado:
      "Recebemos relatos dela se passando por soldados.",

    garota:
      "Minha irmã viu alguém mudar de rosto na frente dela.",

    winry:
      "Edward! Você acredita nos rumores?"
  };

  // Conversa com NPC
  function talkTo(npc: keyof typeof dialogs) {

    currentDialog = dialogs[npc];

    // Se for Winry mostra escolhas
    if (npc === "winry") {

      mostrarEscolhas = true;
      falouComWinry = true;

    } else {

      mostrarEscolhas = false;

    }
  }

  // Escolha SIM
  function responderSim() {

    currentDialog =
      "WINRY: Então tome cuidado. Acho que essa criatura está observando você.";

    mostrarEscolhas = false;
  }

  // Escolha NÃO
  function responderNao() {

    currentDialog =
      "WINRY: Espero que você esteja certo... mas algo está errado.";

    mostrarEscolhas = false;
  }

  // Próxima fase
  function continuar() {
    dispatch("startBoss");
  }
</script>

<div class="scene">

  <!-- Background -->
  <img
    src="/image.png"
    alt="Vila"
    class="background"
  />
  <!-- Mercador -->
  <img
    src="/mercador.png"
    alt="Mercador"
    class="npc mercador"
    on:click={() => talkTo("mercador")}
  />

  <!-- Soldado -->
  <img
    src="/soldado.png"
    alt="Soldado"
    class="npc soldado"
    on:click={() => talkTo("soldado")}
  />

  <!-- Winry -->
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
  <img
    src="/winry.png"
    alt="Winry"
    class="npc winry"
    on:click={() => talkTo("winry")}
  />

  <!-- Garota -->
  <img
    src="/garota.png"
    alt="Garota"
    class="npc garota"
    on:click={() => talkTo("garota")}
  />

</div>

<!-- Caixa de diálogo -->
{#if currentDialog}

<div class="dialog-box">

  <p>{currentDialog}</p>

  {#if mostrarEscolhas}

    <div class="choices">

      <button on:click={responderSim}>
        Sim
      </button>

      <button on:click={responderNao}>
        Não
      </button>

    </div>

  {/if}

</div>

{/if}

<!-- Botão continuar -->

{#if falouComWinry && !mostrarEscolhas}

<button
  class="continue-btn"
  on:click={continuar}
>
  Continuar Caminho
</button>

{/if}