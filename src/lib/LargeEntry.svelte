<script lang="ts">
  import type { Component } from "svelte";
  import JournalEntry from "./JournalEntry.svelte";
  let { component } = $props();
  let activeComponent = $state(component);
  let CurrentComponent: Component<any, any, any> | undefined = $state(undefined);
  let currentProps = $state({});
  import { user } from "../user.svelte";
  import Close from "../assets/close.svg";
  import dayjs from "dayjs";

  $effect(() => {
    if (activeComponent === "journal") {
        CurrentComponent = JournalEntry;
        currentProps = {
            text: user.entries.find((entry) => entry.date === user.currentDate.format("MMMM D, YYYY"))?.journal, 
            onTextUpdate: (newText: string) => {
                const index = user.entries.findIndex((entry) => entry.date === user.currentDate.format("MMMM D, YYYY"));
                if (index === -1) {
                    user.entries.push({
                    date: user.currentDate.format("MMMM D, YYYY"),
                    journal: newText,
                    audioFiles: [],
                    goals: [],
                    });
                    user.entries.sort((entryA, entryB) => dayjs(entryA.date).diff(dayjs(entryB.date)))
                }
                else {
                    user.entries[index].journal = newText;
                } 
            }
        }
    }
    else {
        CurrentComponent = undefined;
    }
  });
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
        <div class="add-entry" onclick="{() => {activeComponent = "journal"}}">
            <p>Add entry...</p>
        </div>    
    {/if}
</main>

<style>
    main {
        grid-column: span 3 / span 3;
        width: 100%;
    }
    .close {
        display: flex;
        align-items: center;
        justify-content: center;
        position: absolute;
        z-index: 10;
        height: 15px;
        width: 15px;
        border-radius: 50%;
        margin: 0;
        padding: 0;
        transform: translateX(1120px) translateY(10px);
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
        height: 205px;
        width: 1120px;
        border-radius: 15px;
        display: flex;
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