<script lang="ts">
  import DateChooser from "./lib/DateChooser.svelte";
  import dayjs, { Dayjs } from "dayjs";
  import LargeEntry from "./lib/LargeEntry.svelte";
  import MediumSplitter from "./lib/MediumSplitter.svelte";
  import { user } from "./user.svelte"
</script>

<main>
  <div class="navbar"></div>
  <div class="journal-margin">
    <div class="journal">
      <div class="main-journal">
        <DateChooser selectedDate={user.currentDate} activeDates={user.entries.map((e) => e.date)} handleDate={(date: Dayjs) => {
          user.currentDate = date;
        }}></DateChooser>
        <div class="journal-entry {user.currentDate.isAfter(dayjs()) ? 'disabled': ''}">
          <div class="date">
            <h1>{user.currentDate.format('MMMM D, YYYY')}</h1>
          </div>
          <div class="entries">
            <div class="entry-row">
              <MediumSplitter slot1="goals" slot2="logs" slot3="goals"/>
            </div>
            <div class="entry-row">
              <LargeEntry component="journal"></LargeEntry>
            </div>
          </div>
        </div>
      </div>
      <div class="sidebar">
        <div class="user-info card">
          <h2>{user.name}</h2>
          <h3>Active since {user.entries[0].date}</h3>
          <p><b>{user.entries.length}</b> days entered</p>
        </div>
        <div class="achievements card"></div>
        <div class="trends card"></div>
      </div>
    </div>
  </div>
</main>

<style>
  main {
    padding: 0;
    margin: 0;
    height: 100%;
  }
  .navbar {
    min-height: 80px;
    background-color: #68CAFF;
    filter: drop-shadow(0px 4px 4px #00000022);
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
  }
  .journal {
    display: flex;
    width: 100%;
    height: 100%;
    box-sizing: border-box;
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
    background-color: #D4F0FF;
    filter: drop-shadow(0px 4px 4px #00000033);
    z-index: 10;
    width: 300px;
    padding: 16px;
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
  }
  .entry-row {
    width: 98%;
  }
</style>
