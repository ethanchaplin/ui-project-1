<script lang="ts">
  import type { Component } from "svelte";
  import { user } from "../user.svelte";
  import Close from "../assets/close.svg";
  import Modal from "./Modal.svelte";
  import TimeEntry from "./TimeEntry.svelte";
  import dayjs from "dayjs";
  import CornerAlert from "./CornerAlert.svelte";

  let alertVisible = $state(false);
  let showModal = $state(false);

  let { component, editMode } = $props();
  let activeComponent = $state(component);
  let CurrentComponent: Component<any, any, any> | undefined =
    $state(undefined);
  let currentProps = $state({});
  $effect(() => {
    if (activeComponent === "minutes") {
      CurrentComponent = TimeEntry;
      currentProps = {
        minutes:
          user.entries.find(
            (entry) => entry.date === user.currentDate.format("MMMM D, YYYY")
          )?.minutes ?? 0,
        onUpdate: (minutes: string) => {
          const index = user.entries.findIndex(
            (entry) => entry.date === user.currentDate.format("MMMM D, YYYY")
          );
          if (index === -1) {
            user.entries.push({
              date: user.currentDate.format("MMMM D, YYYY"),
              journal: "",
              audioFiles: [],
              goals: [],
              minutes: Number.parseInt(minutes, 10),
            });
            alertVisible = true;
            setTimeout(() => {
              alertVisible = false;
            }, 2500);
            user.entries.sort((entryA, entryB) =>
              dayjs(entryA.date).diff(dayjs(entryB.date))
            );
          } else {
            user.entries[index].minutes = Number.parseInt(minutes, 10);
            alertVisible = true;
            setTimeout(() => {
              alertVisible = false;
            }, 2500);
          }
        },
      };
    } else {
      CurrentComponent = undefined;
    }
  });
</script>

<main>
  {#snippet body()}
    <button
      onclick={() => {
        activeComponent = "minutes";
        showModal = false;
      }}>Minutes</button
    >
  {/snippet}
  <Modal
    title="Select an entry type"
    show={showModal}
    content={body}
    onClose={() => {
      showModal = false;
    }}
  ></Modal>
  {#if CurrentComponent}
    {#if editMode}
      <div class="close-container">
        <div
          class="close"
          onclick={() => {
            activeComponent = "";
          }}
        >
          <img src={Close} />
        </div>
      </div>
    {/if}
    <CurrentComponent {...currentProps}></CurrentComponent>
  {:else if editMode}
    <div
      class="add-entry"
      onclick={() => {
        showModal = true;
      }}
    >
      <p>Add entry...</p>
    </div>
  {/if}
  <CornerAlert visible={alertVisible}></CornerAlert>
</main>

<style>
  main {
    height: 100%;
  }
  .close-container {
    width: 100%;
    display: flex;
    justify-content: flex-end;
    height: 15px;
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
