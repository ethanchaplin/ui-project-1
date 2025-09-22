<script lang="ts">
  import dayjs from "dayjs";

  let currentDate = $state(dayjs());
  let scrollX = $state(0);
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

  let { handleDate, selectedDate, activeDates } = $props();
</script>

<main>
    <div class="date-and-month">
        <h3>{currentDate.format('MMMM YYYY')}</h3>
        <div id="date-chooser" onwheel="{(event: WheelEvent) => {
            console.log(event);
            const checkScroll = scrollX + event.deltaY;
            if (checkScroll >= 100) {
                scrollX = 0;
                currentDate = currentDate.subtract(1, 'day');
            }
            else if (checkScroll <= -100) {
                scrollX = 0;
                currentDate = currentDate.add(1, 'day');
            }
            else {
                scrollX = checkScroll;
            }
            
            const dateChooser = document.getElementById("date-chooser");
            dateChooser?.classList.add('smooth-roll');
            dateChooser?.style.setProperty("transform", `translateX(${scrollX}px)`);
        }}">
            {#each [-8, -7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8] as offset}
            <div class="styled-date {currentDate.add(offset, 'day').isAfter(dayjs()) ? 'disabled' : (
                currentDate.add(offset, 'day').date() === selectedDate.date() && currentDate.add(offset, 'day').month() === selectedDate.month() && currentDate.add(offset, 'day').year() === selectedDate.year()
            ) ? 'selected' : activeDates.includes(currentDate.add(offset, 'day').format("MMMM D, YYYY")) ? '' : 'inactive'}" onclick="{() => {
                handleDate(currentDate.add(offset, 'day'));
                currentDate = currentDate.add(offset, 'day');
                scrollX = 0;
                const dateChooser = document.getElementById("date-chooser");
                dateChooser?.style.setProperty("transform", `translateX(${scrollX}px)`)
            }}">
                <h3>{currentDate.add(offset, 'day').date()}</h3>
                <p>{days.at(currentDate.add(offset, 'day').day())}</p>
            </div>
            {/each}
        </div>
    </div>
</main>

<style>
    h3 {
        margin: 0;
    }
    p {
        margin: 0;
    }
    #date-chooser {
        max-height: 5rem;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 75px;
    }
    .fog {
        position: absolute;
        z-index: 2;
        background: rgba(255, 255, 255, 0);
        background: linear-gradient(90deg, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0) 15%, rgba(255, 255, 255, 0) 85%, rgba(255, 255, 255, 1) 100%);
        width: 78vw;
        height: 90px;
        left: 0;
        pointer-events: none;
    }
    .date-and-month {
        display: flex;
        flex-direction: column;
        align-items: center;
        border-bottom: solid black 2px;
        padding-bottom: 5px;
    }
    .selected {
        color: #68CAFF;
        p {
            color: #68CAFF !important;
        }
    }
    .disabled {
        color: #dddddd;
        p {
            color: #dddddd !important;
        }
        pointer-events: none;
    }
    .inactive {
        color: #ffa9a9;
        p {
            color: #ffa9a9 !important;
        }
    }
    .styled-date {
        text-align: center;
        cursor: pointer;
        user-select: none;
        p {
            text-transform: uppercase;
            font-size: 10px;
            font-weight: 700;
            color: #888888;
        }
    }
</style>