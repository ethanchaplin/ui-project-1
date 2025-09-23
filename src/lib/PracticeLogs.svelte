<script lang="ts">
  import AudioPlayer from "./AudioPlayer.svelte";
  let { files, onUpload } = $props();
</script>

<main>
  <h2>Practice Logs</h2>
  <div class="audio-files">
    {#each files as file}
      <AudioPlayer src={file}></AudioPlayer>
    {/each}
  </div>
  <div class="add-audio-container">
    <input
      type="file"
      id="fileInput"
      style="display: none;"
      accept="audio/*"
      onchange={() => {
        const fileIn = document.getElementById("fileInput") as HTMLInputElement;
        if (fileIn.files) {
          onUpload(URL.createObjectURL(fileIn.files[fileIn.files.length - 1]));
        }
      }}
    />
    <div
      class="add-audio"
      onclick={() => {
        const fileInput = document.getElementById(
          "fileInput"
        ) as HTMLInputElement;
        fileInput?.click();
      }}
    >
      <p>Add new recording...</p>
    </div>
  </div>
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
  .add-audio {
    height: 40px;
    border-radius: 10px;
    border: 3px dashed #d9d9d9;
    display: flex;
    width: 100%;
    align-items: center;
    justify-content: space-around;
    cursor: pointer;
    transition: all 0.2s ease;
    &:hover {
      background-color: #f4f4f4;
    }
    p {
      color: #d9d9d9;
      font-weight: 600;
    }
  }
  .audio-files {
    display: flex;
    flex-direction: column;
    justify-content: start;
    max-height: 125px;
    width: 100%;
    padding: 10px;
    gap: 15px;
    overflow: auto;
  }
  .add-audio-container {
    width: 100%;
    padding-top: 10px;
    overflow: auto;
    display: flex;
    align-items: center;
    justify-content: center;
  }
</style>
