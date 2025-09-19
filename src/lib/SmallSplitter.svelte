<script lang="ts">
  import SmallEntry from "./SmallEntry.svelte";
    
    let { slot1, slot2, slot3 } = $props();
</script>

<main>
    <div class="medium-splitter">
        <SmallEntry component={slot1}></SmallEntry>
        <SmallEntry component={slot2}></SmallEntry>
        <SmallEntry component={slot3}></SmallEntry>
    </div>
</main>

<style>
    .medium-splitter {
        display: grid;
        grid-template-rows: repeat(3, minmax(0, 1fr));
        height: 200px;
    }
</style>