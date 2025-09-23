<script lang="ts">
  const { minutes, onUpdate } = $props();
</script>

<main>
  <h2>Minutes Practiced</h2>
  <input
    id="minute"
    type="number"
    onchange={() => {
      const input = document.getElementById("minute") as HTMLTextAreaElement;
      onUpdate(input.value);
    }}
    value={minutes}
  />
</main>

<style>
  h2 {
    text-align: left;
    margin-bottom: 0;
    margin-top: 0;
  }
  main {
    width: 98%;
    height: 150px;
  }
  input {
    width: 100%;
    height: 35px;
    border-radius: 10px;
  }
</style>
