<script lang="ts">
    import Close from "../assets/close.svg";
    const { title, show, content, onClose} = $props();
</script>

<main class={show ? 'show' : 'hide'}>
    <div class="modal-card">
        <div class="close-container">
            <div class="close" onclick={onClose}>
                <img src={Close} />
            </div>
        </div>
        <h2>{title}</h2>
        {@render content()}
    </div>
</main>

<style>
    .hide {
        visibility: hidden;
    }
    .show {
        visibility: visible;
    }
    .close-container {
        width: 100%;
        display: flex;
        flex-direction: row-reverse;
    }
    .close {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 15px;
        width: 15px;
        border-radius: 50%;
        margin: 0;
        padding: 0;
        margin: 10px;
        background-color: #d9d9d9;

        &:hover {
            background-color: #aaaaaa;
            cursor: pointer;
        }
        &:active {
            background-color: #999999;
        }
    }
    main {
        height: 100vh;
        width: 100vw;
        position: absolute;
        z-index: 1000;
        background-color: #00000088;
        backdrop-filter: blur(5px);
        display: flex;
        align-items: center;
        justify-content: center;
        top: 0;
        right: 0;
        h2 {
            margin-top: 0;
        }
    }
    .modal-card {
        background-color: white;
        border-radius: 10px;
        height: 40vh;
        width: 40vw;
        text-align: center;
        pointer-events: all;
        display: flex;
        flex-direction: column;
    }
</style>