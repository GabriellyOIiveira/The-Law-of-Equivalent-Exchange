<script lang="ts">
  import { createEventDispatcher } from 'svelte';
  const dispatch = createEventDispatcher();

  function finalizarBatalha() {
    dispatch('win');
  }
</script>