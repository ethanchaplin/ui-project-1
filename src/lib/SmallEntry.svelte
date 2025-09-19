<script lang="ts">
  import type { Component } from "svelte";
  import GoalsEntry from "./GoalsEntry.svelte";
  import PracticeLogs from "./PracticeLogs.svelte";
  import { user } from "../user.svelte"
  import Close from "../assets/close.svg";

  let { component } = $props();
  let activeComponent = $state(component);
  let CurrentComponent: Component<any, any, any> | undefined = $state(undefined);
  let currentProps = $state({});
  $effect(() => {
    if (component === "goals") {
        CurrentComponent = GoalsEntry;
        currentProps = {goals: [], checkedGoals: [], onToggleGoal: () => {}}
    }
    else if (component === "logs") {
        CurrentComponent = PracticeLogs;
        currentProps = {files: []};
    }
    else {
        CurrentComponent = undefined;
    }
  })

</script>

<main>
    {#if CurrentComponent}
        {#if activeComponent !== "splitter"}
            <div class="close" onclick="{() => {activeComponent = "";}}">
                <img src={Close} />
            </div>
        {/if}
        <CurrentComponent {...currentProps}></CurrentComponent>        
    {:else}
        <div class="add-entry" onclick="{() => {activeComponent = ""}}">
            <p>Add entry...</p>
        </div>    
    {/if}
</main>

<style>
    .close {
        position: absolute;
        z-index: 10;
        height: 15px;
        width: 15px;
        border-radius: 50%;
        margin: 0;
        padding: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        transform: translateX(330px) translateY(10px);
        background-color: #d9d9d9;

        &:hover {
            background-color: #aaaaaa;
            cursor: pointer;
        }
        &:active {
            background-color: #999999;
        }
    }
    .add-entry {
        border: 5px #d9d9d9 dashed;
        height: 50px;
        border-radius: 15px;
        display: flex;
        margin: 10px;
        align-items: center;
        justify-content: center;
        p {
            font-weight: 500;
            color: #d9d9d9;
        }
        &:hover {
            background-color: #eeeeee;
            cursor: pointer;
        }
    }
</style>