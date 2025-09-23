<script lang="ts">
  const { visible } = $props();
</script>

<main class={visible ? "visible" : ""}>
  <p>Saved sucessfully!</p>
</main>

<style>
  main {
    height: 60px;
    width: 250px;
    position: absolute;
    right: 50px;
    bottom: 30px;
    background-color: white;
    border-radius: 15px;
    filter: drop-shadow(0px 4px 4px #00000022);
    opacity: 0%;
    overflow: hidden;
    z-index: 100;
    display: flex;
    flex-direction: column;
    align-items: center;
    transition: opacity 0.5s ease;
  }
  .visible {
    opacity: 100%;
  }
</style>
