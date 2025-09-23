<script lang="ts">
  import MediumEntry from "./MediumEntry.svelte";

  let { slot1, slot2, slot3, editMode } = $props();
</script>

<main>
  <div class="medium-splitter">
    <MediumEntry component={slot1} {editMode}></MediumEntry>
    <MediumEntry component={slot2} {editMode}></MediumEntry>
    <MediumEntry component={slot3} {editMode}></MediumEntry>
  </div>
</main>

<style>
  .medium-splitter {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    height: 250px;
    gap: 50px;
  }
</style>
