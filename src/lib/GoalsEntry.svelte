<script lang="ts">
  import { user } from '../user.svelte';
  import Modal from './Modal.svelte';

  let { goals, checkedGoals, onToggleGoal } = $props();
  let showModal = $state(false);
  let modalText = $state("");
</script>

<main>
    {#snippet body()}
        <div class="goal-entry">
            <input bind:value={modalText}/>
            <button onclick="{() => {
                if (modalText !== "") {
                    user.goals.push(modalText);
                }
                modalText = "";
                showModal = false; 
            }}">Add Goal</button>
        </div>
    {/snippet}
    <Modal title="Add Goal" show={showModal} content={body} onClose={() => {
        modalText = "";
        showModal = false; 
    }}></Modal>
    <h2>Goals</h2>
    <div class="goals">
        {#each goals as goal}
            <div class="goal-check">
                <input type="checkbox" checked={
                    checkedGoals.includes(goal)
                } oninput={
                    () => {onToggleGoal(goal)}
                }>
                <p>{goal}</p>
            </div>
        {/each}
    </div>
    <div class="add-goal-container" onclick={() => {showModal = true;}}>
        <div class="add-goal">
            <p>Add new goal...</p>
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
    }
    input {
        display: flex;
    }
    p {
        margin: 0;
    }
    .goal-entry {
        display: flex;
        flex-direction: column;
    }
    .add-goal {
        height: 40px;
        border-radius: 10px;
        border: 3px dashed #D9D9D9; 
        display: flex;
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
    .goals {
        display: flex;
        flex-direction: column;
        justify-content: start;
        width: 100%;
        padding: 10px;
        gap: 15px;
        overflow: auto;
        max-height: 75px;
    }
    .add-goal-container {
        width: 100%;
        padding-top: 10px;
        overflow: auto;
    }
    .goal-check {
        display: flex;
    }
    .fog {
        pointer-events: none;
        position: absolute;
        z-index: 100;
        width: 340px;
        height: 135px;
        background: rgba(255, 255, 255, 0);
        background: linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0) 25%, rgba(255, 255, 255, 1) 25%, rgba(255, 255, 255, 0) 40%, rgba(255, 255, 255, 0) 75%, rgba(255, 255, 255, 1) 100%);
    }
</style>