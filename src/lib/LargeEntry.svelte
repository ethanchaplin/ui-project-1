<script lang="ts">
  import type { Component } from "svelte";
  import JournalEntry from "./JournalEntry.svelte";
  import MediumSplitter from "./MediumSplitter.svelte";
  let { component, editMode } = $props();
  let activeComponent = $state(component);
  let CurrentComponent: Component<any, any, any> | undefined =
    $state(undefined);
  let currentProps = $state({});
  import { user } from "../user.svelte";
  import Close from "../assets/close.svg";
  import dayjs from "dayjs";
  import Modal from "./Modal.svelte";
  import CornerAlert from "./CornerAlert.svelte";
  let showModal = $state(false);
  let alertVisible = $state(false);

  $effect(() => {
    if (activeComponent === "journal") {
      CurrentComponent = JournalEntry;
      currentProps = {
        text: user.entries.find(
          (entry) => entry.date === user.currentDate.format("MMMM D, YYYY")
        )?.journal,
        onTextUpdate: (newText: string) => {
          const index = user.entries.findIndex(
            (entry) => entry.date === user.currentDate.format("MMMM D, YYYY")
          );
          if (index === -1) {
            user.entries.push({
              date: user.currentDate.format("MMMM D, YYYY"),
              journal: newText,
              audioFiles: [],
              goals: [],
              minutes: 0,
            });
            alertVisible = true;
            setTimeout(() => {
              alertVisible = false;
            }, 2500);
            user.entries.sort((entryA, entryB) =>
              dayjs(entryA.date).diff(dayjs(entryB.date))
            );
          } else {
            user.entries[index].journal = newText;
            alertVisible = true;
            setTimeout(() => {
              alertVisible = false;
            }, 2500);
          }
        },
      };
    } else if (activeComponent.startsWith("msplitter")) {
      CurrentComponent = MediumSplitter;
      const slots = activeComponent.slice(9).split("=");
      currentProps = {
        slot1: slots[0],
        slot2: slots[1],
        slot3: slots[2],
        editMode,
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
        activeComponent = "journal";
        showModal = false;
      }}>Journal</button
    >
    <button
      onclick={() => {
        activeComponent = "msplitter";
        showModal = false;
      }}>Splitter</button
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
    grid-column: span 3 / span 3;
    width: 100%;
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
    height: 205px;
    width: 100%;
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
