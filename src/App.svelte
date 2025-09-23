<script lang="ts">
  import DateChooser from "./lib/DateChooser.svelte";
  import dayjs, { Dayjs } from "dayjs";
  import LargeEntry from "./lib/LargeEntry.svelte";
  import SaveButton from "./assets/save.svg";
  import SettingsButton from "./assets/settings.svg";
  import EditButton from "./assets/edit.svg";
  import { user } from "./user.svelte";
  import Modal from "./lib/Modal.svelte";
  import ExampleGraph from "./assets/example_graph.svg";

  let primaryColor = $state("#68CAFF");
  let secondaryColor = $state("#D4F0FF");
  let showModal = $state(false);

  let avgGoalMinutes = $state(15);

  let editMode = $state(false);
</script>

<main>
  {#snippet body()}
    <div class="settings">
      <div class="row">
        <input type="color" bind:value={primaryColor} />
        <p>Primary Color</p>
      </div>
      <div class="row">
        <input type="color" bind:value={secondaryColor} />
        <p>Secondary Color</p>
      </div>
      <button
        onclick={() => {
          primaryColor = "#68CAFF";
          secondaryColor = "#D4F0FF";
        }}>Reset Colors</button
      >
      <div class="row">
        <p>Daily Practice Goal</p>
        <input type="number" bind:value={avgGoalMinutes} />
      </div>
    </div>
  {/snippet}
  <Modal
    title="Settings"
    show={showModal}
    content={body}
    onClose={() => {
      showModal = false;
    }}
  ></Modal>
  <div class="navbar" style="background-color: {primaryColor}">
    <h2>InstruMental</h2>
    <div class="buttons">
      <div class="ico-button">
        <img src={SettingsButton} onclick={() => (showModal = true)} />
      </div>
      <div class="ico-button">
        <img
          src={editMode ? SaveButton : EditButton}
          onclick={() => {
            editMode = !editMode;
          }}
        />
      </div>
    </div>
  </div>
  <div class="journal-margin">
    <div class="journal">
      <div class="main-journal">
        <DateChooser
          selectedDate={user.currentDate}
          activeDates={user.entries.map((e) => e.date)}
          handleDate={(date: Dayjs) => {
            user.currentDate = date;
          }}
        ></DateChooser>
        <div
          class="journal-entry {user.currentDate.isAfter(dayjs())
            ? 'disabled'
            : ''}"
        >
          <div class="entries">
            <div class="entry-row">
              <LargeEntry
                component="msplitterlogs=goals=ssplitterminutes"
                {editMode}
              ></LargeEntry>
            </div>
            <div class="entry-row">
              <LargeEntry component="journal" {editMode}></LargeEntry>
            </div>
          </div>
        </div>
      </div>
      <div class="sidebar">
        <div class="user-info card" style="background-color: {secondaryColor}">
          <h2>{user.name}</h2>
          <h3>Active since {user.entries[0].date}</h3>
          <p><b>{user.entries.length}</b> days entered</p>
        </div>
        <div
          class="achievements card"
          style="background-color: {secondaryColor}"
        >
          <h2>Daily Minutes Average</h2>
          <p>
            <b
              >{(
                user.entries
                  .map((entry) => entry.minutes)
                  .reduce((a, b) => a + b) / user.entries.length
              ).toFixed(2)}</b
            >/{avgGoalMinutes} minutes
          </p>
        </div>
        <div class="trends card" style="background-color: {secondaryColor}">
          <h2>Trends</h2>
          <img src={ExampleGraph} />
        </div>
      </div>
    </div>
  </div>
</main>

<style>
  main {
    padding: 0;
    margin: 0;
  }
  .settings {
    display: flex;
    flex-direction: column;
    margin-left: 15px;
    font-weight: 600;
    .row {
      display: flex;
      align-items: center;
      gap: 30px;
    }
  }
  .navbar {
    min-height: 80px;
    width: 100vw;
    filter: drop-shadow(0px 4px 4px #00000022);
    margin: 0;
    padding: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .buttons {
      margin-right: 2rem;
      display: flex;
      gap: 20px;
    }
    h2 {
      padding: 0;
      margin: 0 0 0 2rem;
    }
  }
  .ico-button {
    width: 35px;
    height: 35px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    img {
      height: 25px;
      width: 25px;
      cursor: pointer;
    }
    &:hover {
      background-color: #00000044;
    }

    &:active {
      background-color: #00000066;
    }
  }
  .date {
    text-align: left;
    margin: 0;
    h1 {
      font-size: 2.25rem;
      margin-bottom: 12px;
      margin-top: 12px;
    }
  }
  .journal-margin {
    margin: 0.5rem 2rem;
    height: 100%;
  }
  .journal {
    display: flex;
    width: 100%;
    height: 100%;
    box-sizing: border-box;
  }
  .journal-entry {
    margin-right: 2rem;
    margin-top: 1rem;
  }
  .main-journal {
    width: 80%;
  }
  .sidebar {
    width: 20%;
    height: 575px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    gap: 30px;
  }
  .disabled {
    pointer-events: none;
    color: #dddddd;
    border-color: #dddddd;
  }
  .card {
    border-radius: 10px;
    filter: drop-shadow(0px 4px 4px #00000033);
    z-index: 10;
    width: 300px;
    padding: 16px;
    h2 {
      margin-top: 0px;
    }
  }
  .user-info {
    height: 200px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    text-align: left;
    h2 {
      margin: 0;
      font-size: 2rem;
    }
    h3 {
      margin: 0;
      font-size: 1rem;
    }
    p {
      margin: 0;
    }
  }
  .achievements {
    height: 200px;
  }
  .trends {
    height: 200px;
  }
  .entries {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  .entry-row {
    width: 98%;
  }
</style>
