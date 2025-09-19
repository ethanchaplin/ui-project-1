<script lang="ts">
  import AudioPlayer from "./AudioPlayer.svelte";
  let { files } = $props();
</script>

<main>
    <div class="fog"></div>
    <h2>Practice Logs</h2>
    <div class="audio-files">
        {#each files as file}
            <AudioPlayer src={file}></AudioPlayer>
        {/each}
    </div>
    <div class="add-audio-container">
        <div class="add-audio">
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
        width: 90%;
    }
    .add-audio {
        height: 40px;
        border-radius: 10px;
        border: 3px dashed #D9D9D9; 
        display: flex;
        width: 100%;
        align-items: center;
        justify-content: space-around;
        cursor: pointer;
        transition: all .2s ease;
        &:hover {
            background-color: #f4f4f4;
        }
        p {
            color: #D9D9D9;
            font-weight: 600;
        }
    }
    .audio-files {
        display: flex;
        flex-direction: column;
        justify-content: start;
        max-height: 75px;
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
    .fog {
        pointer-events: none;
        position: absolute;
        z-index: 100;
        width: 340px;
        height: 131px;
        background: rgba(255, 255, 255, 0);
        background: linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0) 25%, rgba(255, 255, 255, 1) 25%, rgba(255, 255, 255, 0) 40%, rgba(255, 255, 255, 0) 87%, rgba(255, 255, 255, 1) 100%);
    }
</style>