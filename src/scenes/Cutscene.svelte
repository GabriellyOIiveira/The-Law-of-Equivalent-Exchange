<script lang="ts">
  import { onMount, onDestroy } from "svelte";
  import "../assets/styles/cutscene.css";

  // 📥 Conexões vindas do App.svelte
  export let onCutsceneEnd: () => void;
  export let language: "pt" | "en";

  // 🖼️ Importando os desenhos da introdução
  import C1 from "./Cutscene/CS1.jpeg";
  import C2 from "./Cutscene/CS2.jpeg";
  import C3 from "./Cutscene/CS3.jpeg";
  import C4 from "./Cutscene/CS4.jpeg";
  import C5 from "./Cutscene/CS5.jpeg";
  import C6 from "./Cutscene/CS6.jpeg";
  import C7 from "./Cutscene/CS7.jpeg";
  import C8 from "./Cutscene/CS8.jpeg";
  import C9 from "./Cutscene/CS9.jpeg";
  import C10 from "./Cutscene/CS10.jpeg";
  import C11 from "./Cutscene/CS11.jpeg";
  import C12 from "./Cutscene/CS12.jpeg";
  import C13 from "./Cutscene/CS13.jpeg";
  import C14 from "./Cutscene/CS14.jpeg";
  import C15 from "./Cutscene/CS15.jpeg";
  import C16 from "./Cutscene/CS16.jpeg";
  import C17 from "./Cutscene/CS17.jpeg";
  import C18 from "./Cutscene/CS18.jpeg";
  import C19 from "./Cutscene/CS19.jpeg";
  import C20 from "./Cutscene/CS20.jpeg"; 
  import C21 from "./Cutscene/CS21.jpeg";
  import C22 from "./Cutscene/CS22.jpeg";

  // 📖 Banco de dados da história
  const historia = {
    pt: [
      { imagem: C1, texto: "Após a morte de sua mãe, Trisha Elric..." },
      { imagem: C2, texto: "os irmãos Edward e Alphonse Elric ficam devastados, incapazes de aceitar a perda." },
      { imagem: C3, texto: "Eles decidem desafiar uma das maiores leis da alquimia: a Transmutação Humana." },
      { imagem: C4, texto: "35L de água, 20kg de carbono, 4L de amônia, 1.5kg de cal, 800g de fósforo, 250g de sais, 100g de nitrogênio, 80g de enxofre..." },
      { imagem: C5, texto: "7.5g de flúor, 5g de ferro, 3g de silício. E a alma de sua mãe." },
      { imagem: C6, texto: "A fórmula dos elementos que compõem um corpo humano. Mas a tentativa falha miseravelmente." },
      { imagem: C7, texto: "A transmutação é interrompida por uma força desconhecida. Edward perde sua perna e Alphonse perde seu corpo inteiro." },
      { imagem: C8, texto: "No momento da transmutação, um portal misterioso se abre diante deles. Edward encontra uma entidade." },
      { imagem: C8, texto: "- Ah que bom que você perguntou. " },
      { imagem: C8, texto: "- Eu sou a existência que vocês chamam de mundo" },
      { imagem: C8, texto: "- também sou chamado de universo, ou de deus, ou de verdade, ou de tudo" },
      { imagem: C8, texto: "- ou ainda de um e mais" },
      { imagem: C9, texto: "- eu sou você" },
      { imagem: C10, texto: "- eu sou o que vocês são" },
      { imagem: C10, texto: "- eu sou o que vocês querem ser" },
      { imagem: C10, texto: "- eu sou o que vocês temem ser" },
      { imagem: C11, texto: "- eu sou a lei da Troca Equivalente" },
      { imagem: C11, texto: "- a lei que rege a alquimia" },
      { imagem: C11, texto: "- a lei que rege tudo" },
      { imagem: C11, texto: "- mas eu não sou um deus. Eu sou apenas um reflexo do desejo humano por poder e conhecimento." },
      { imagem: C11, texto: "- e é por isso que eu estou aqui. Para testar os limites da humanidade e ver até onde eles podem chegar." },
      { imagem: C11, texto: "- me mostre mais" },
      { imagem: C12, texto: "- So posso mostrar o equivalente à taxa que você pagou" },
      { imagem: C12, texto: "- taxa?." },
      { imagem: C12, texto: "- sim taxa." },
      { imagem: C13, texto: " " },
      { imagem: C13, texto: "- Não... não era isso." },
      { imagem: C13, texto: "- Droga" },
      { imagem: C13, texto: "- Socorro... Me ajudem..." },
      { imagem: C14, texto: "- Não pode ser, Não..." },
      { imagem: C15, texto: "- Nâo era isso que eu queria!" },
      { imagem: C14, texto: "- Al... Alphonse." },
      { imagem: C14, texto: "- Por minha culpa.." },
      { imagem: C14, texto: "- Droga!" },
      { imagem: C14, texto: "- Devolva... Ele é meu irmãozinho..." },
      { imagem: C14, texto: "- Que seja um braço, uma perna..."  },
      { imagem: C16, texto: "- Que seja meu coração! Pode levar!" },
      { imagem: C16, texto: "- Then me dê ele de volta..." },
      { imagem: C17, texto: "- É meu único irmão!" },
      { imagem: C18, texto: "Desesperado para salvar o irmão, Edward sacrifica seu braço direito para prender a alma de Alphonse em uma armadura de aço." },
      { imagem: C18, texto: "Quando o ritual acaba, os irmãos percebem que cometeram um erro irreversível. " },
      { imagem: C21, texto: " " },
      { imagem: C21, texto: "em meio aos destroços do porão, um Alquimista Federal surge diante dos irmãos caídos. Roy Mustang" },
      { imagem: C19, texto: "- Vão passar o resto da vida chorando em desespero...ou se ajoelhar perante o exercito em busca das possibilidades que ele oferece?" },
      { imagem: C19, texto: "- Havendo qualquer possibilidade nesse caminho, vocês devem seguir em frente para recuperar seus corpos. Mesmo que seja um rio lamacento" },
      { imagem: C20, texto: "O convite é aceito. O Führer King Bradley assina o decreto formal:" }, 
      { imagem: C22, texto: "Eu, Führer King Bradley por meio deste designo Edward Elric, como alquimista federal sob o titulo de alquimista de aço" },
      { imagem: C20, texto: "Carregando o peso de seus pecados em próteses de metal e armaduras frias, os irmãos Elric partem atrás de uma única pista: A lendária Pedra Filosofal." }
    ],
    en: [
      { imagem: C1, texto: "After the death of their mother, Trisha Elric..." },
      { imagem: C2, texto: "The brothers Edward and Alphonse Elric are devastated, unable to accept the loss." },
      { imagem: C3, texto: "They decide to challenge one of the greatest laws of alchemy: Human Transmutation." },
      { imagem: C4, texto: "35L of water, 20kg of carbon, 4L of ammonia, 1.5kg of lime, 800g of phosphorus, 250g of salts, 100g of nitrogen, 80g of sulfur..." },
      { imagem: C5, texto: "7.5g of fluorine, 5g of iron, 3g of silicon. And the soul of their mother." },
      { imagem: C6, texto: "The formula of the elements that compose a human body. But the attempt fails miserably." },
      { imagem: C7, texto: "The transmutation is interrupted by an unknown force. Edward loses his leg and Alphonse loses his entire body." },
      { imagem: C8, texto: "At the moment of transmutation, a mysterious portal opens before them. Edward encounters an entity." },
      { imagem: C8, texto: "- Oh, that's great that you asked. " },
      { imagem: C8, texto: "- I am the existence that you call the world" },
      { imagem: C8, texto: "- I am also called the universe, or God, or truth, or everything" },
      { imagem: C8, texto: "- or still the one and the many" },
      { imagem: C9, texto: "- I am you" },
      { imagem: C10, texto: "- I am what you are" },
      { imagem: C10, texto: "- I am what you want to be." },
      { imagem: C10, texto: "- I am what you fear to be" },
      { imagem: C11, texto: "- I am the law of Equivalent Exchange" },
      { imagem: C11, texto: "- the law that governs alchemy" },
      { imagem: C11, texto: "- the law that governs everything" },
      { imagem: C11, texto: "- but I am not a god. I am merely a reflection of the human desire for power and knowledge." },
      { imagem: C11, texto: "- And that's why I'm here. To test the limits of humanity and see how far they can go." },
      { imagem: C11, texto: "- Show me more." },
      { imagem: C12, texto: "- I can only show you the equivalent of the fee you paid." },
      { imagem: C12, texto: "- tax?." },
      { imagem: C12, texto: "- yes, tax." },
      { imagem: C13, texto: " " },
      { imagem: C13, texto: "- No... that wasn't it." },
      { imagem: C13, texto: "- no..." },
      { imagem: C13, texto: "- Help... Please help me..." },
      { imagem: C14, texto: "- It can't be, no..." },
      { imagem: C15, texto: "- That's not what I wanted!" },
      { imagem: C14, texto: "- Al... Alphonse." },
      { imagem: C14, texto: "- It's my fault..." },
      { imagem: C14, texto: "- Please!" },
      { imagem: C14, texto: "- Give him back... He's my little brother..." },
      { imagem: C14, texto: "- Whether it's an arm, a leg..."  },
      { imagem: C16, texto: "- Let it be my heart! You can take it!" },
      { imagem: C16, texto: "- Then give it back to me..." },
      { imagem: C17, texto: "- He's my only brother!" },
      { imagem: C18, texto: "Desperate to save his brother, Edward sacrifices his right arm to trap Alphonse's soul in a suit of steel." },
      { imagem: C18, texto: "When the ritual ends, the brothers realize they have made an irreversible mistake. " },
      { imagem: C21, texto: " " },
      { imagem: C21, texto: "Amidst the wreckage of the basement, a State Alchemist emerges before the fallen brothers. Roy Mustang" },
      { imagem: C19, texto: "- Will you spend the rest of their lives crying in despair...or kneel before the army seeking the opportunities it offers?" },
      { imagem: C19, texto: "- If there is any possibility along this path, you must press on to recover your bodies. Even if it is a muddy river." },
      { imagem: C20, texto: "The invitation is accepted. Führer King Bradley signs the formal decree:" }, 
      { imagem: C22, texto: "I, Führer King Bradley, hereby appoint Edward Elric as a State Alchemist under the title of Fullmetal Alchemist." },
      { imagem: C20, texto: "Carrying the weight of their sins in metal prosthetics and cold armor, the Elric brothers set out in search of a single clue: The legendary Philosopher's Stone." }
    ]
  };

  type Cena = { imagem: string; texto: string };
  
  let antigosLanguage = language;
  let atuais: Cena[] = historia[language] ?? historia.pt;
  let indexAtual = 0;
  let textoExibido = "";
  let caractereIndex = 0;
  let intervaloDigitação: any;
  let mostrarBalao = false;

  // 🌟 GUARDA REATIVA TRAVADA: Só age se o idioma realmente mudar de valor
  $: if (language !== antigosLanguage) {
    antigosLanguage = language;
    atuais = historia[language] ?? historia.pt;
    
    if (indexAtual >= atuais.length) {
      indexAtual = 0;
    }
    // Reinicia o efeito de digitação suavemente no idioma correto
    setTimeout(() => {
      iniciarDigitação();
    }, 20);
  }
    
  // ⌨️ Animação de digitação
  function iniciarDigitação() {
    clearInterval(intervaloDigitação);
    textoExibido = "";
    caractereIndex = 0;
    mostrarBalao = false; 

    if (!atuais[indexAtual]) return;

    const textoCompleto = atuais[indexAtual].texto;

    intervaloDigitação = setInterval(() => {
      if (caractereIndex < textoCompleto.length) {
        textoExibido += textoCompleto[caractereIndex];
        caractereIndex++;
      } else {
        clearInterval(intervaloDigitação);
        if (indexAtual === 7) {
          mostrarBalao = true; 
        }
      }
    }, 40); 
  }

  // 🚀 Avançar para a próxima página (Consertado!)
  function proximaCena() {
    if (mostrarBalao) return; 
    if (!atuais[indexAtual]) return;

    const textoCompleto = atuais[indexAtual].texto;

    // Se o texto ainda está digitando, força ele a aparecer completo
    if (textoExibido.length < textoCompleto.length) {
      clearInterval(intervaloDigitação);
      textoExibido = textoCompleto;
      if (indexAtual === 7) mostrarBalao = true;
      return;
    } 

    // Só passa para a próxima se não for o último item do array
    if (indexAtual < atuais.length - 1) {
      indexAtual++;
      iniciarDigitação(); 
    } else {
      finalizar();
    }
  }

  function selecionarEscolha() {
    mostrarBalao = false;
    indexAtual++;
    iniciarDigitação();
  }

  function finalizar() {
    clearInterval(intervaloDigitação);
    onCutsceneEnd();
  }

 function handleKeyDown(event: KeyboardEvent) {
  if (event.key === "Enter") {
    console.log("ENTER CUTSCENE");

    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();

    proximaCena();
  }

  if (event.key.toLowerCase() === "x") {
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();

    finalizar();
  }
}
  onMount(() => {
    iniciarDigitação(); 
    window.addEventListener("keydown", handleKeyDown); 
  });

  onDestroy(() => {
    clearInterval(intervaloDigitação); 
    window.removeEventListener("keydown", handleKeyDown); 
  });
</script>

<div class="cutscene-container">
  
  <button class="skip-tip" on:click={finalizar}>
    {language === "pt" ? "Pressione [X] para pular" : "Press [X] to skip"}
  </button>

  <div class="image-wrapper">
    <img src={atuais[indexAtual].imagem} alt="Story" class="story-img" />
    
    {#if mostrarBalao}
      <div class="choice-balloon">
        <button class="choice-btn" on:click={selecionarEscolha}>
          ➟ {language === "pt" ? "Quem é você?" : "Who are you?"}
        </button>
      </div>
    {/if}
  </div> 
  
  <div class="text-wrapper">
    <p class="story-text">{textoExibido}<span class="cursor">_</span></p>
  </div>

  {#if !mostrarBalao}
    <button class="next-btn" on:click={proximaCena}>➟</button>
  {/if}

</div>

<style>
  @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');
</style>