<script lang="ts">
    let { onTextUpdate, text } = $props();
</script>

<main>
    <h2>Journal</h2>
    <div class="journal-input">
        <textarea id="journal" oninput="{() => {
            const input = document.getElementById("journal") as HTMLTextAreaElement;
            onTextUpdate(input.value);
        }}">{text}</textarea>
    </div>
</main>

<style>
    h2 {
        margin-bottom: 0px;
        margin-top: 0px;
    }
    textarea {
        height: 180px;
        width: 1120px;
        border-radius: 5px;
        border: 3px solid #D9D9D9;
        resize: none;
    }
</style>