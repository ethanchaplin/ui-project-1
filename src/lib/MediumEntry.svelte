<script lang="ts">
  import type { Component } from "svelte";
  import GoalsEntry from "./GoalsEntry.svelte";
  import PracticeLogs from "./PracticeLogs.svelte";
  import SmallSplitter from "./SmallSplitter.svelte";
  import { user } from "../user.svelte";
  import Close from "../assets/close.svg";
  import dayjs from "dayjs";

  let { component } = $props();
  let activeComponent = $state("");
  activeComponent = component;
  let CurrentComponent: Component<any, any, any> | undefined = $state(undefined);
  let currentProps = $state({});
  $effect(() => {
    if (activeComponent === "goals") {
        CurrentComponent = GoalsEntry;
        currentProps = {
            checkedGoals: user.entries.find((entry) => entry.date === user.currentDate.format("MMMM D, YYYY"))?.goals ?? [], 
            goals: user.goals, 
            onToggleGoal: (goal: string) => {
                const index = user.entries.findIndex((entry) => entry.date === user.currentDate.format("MMMM D, YYYY"));
                if (index === -1) {
                    user.entries.push({
                        date: user.currentDate.format("MMMM D, YYYY"),
                        journal: "",
                        audioFiles: [],
                        goals: [goal],
                    });
                    user.entries.sort((entryA, entryB) => dayjs(entryA.date).diff(dayjs(entryB.date)))
                    }
                else {
                    if(user.entries[index].goals?.includes(goal)) {
                        user.entries[index].goals.splice(user.entries[index].goals.indexOf(goal), 1);
                        console.log(user.entries[index].goals);
                    }
                    else {
                        user.entries[index].goals?.push(goal);
                    }
                } 
            }
        }
    }
    else if (activeComponent === "logs") {
        CurrentComponent = PracticeLogs;
        currentProps = {
            files: user.entries.find((entry) => entry.date === user.currentDate.format("MMMM D, YYYY"))?.audioFiles ?? []
        };
    }
    else if (activeComponent === "splitter") {
        CurrentComponent = SmallSplitter;
        currentProps = {slot1: "", slot2: "", slot3: ""};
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
        <div class="add-entry" onclick="{() => {activeComponent = "logs"}}">
            <p>Add entry...</p>
        </div>    
    {/if}
</main>

<style>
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
        transform: translateX(345px) translateY(10px);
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
        height: 175px;
        width: 345px;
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