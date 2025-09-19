import dayjs from "dayjs";
import Audio from "./assets/bossa nova guitar.mp3"
import Audio2 from './assets/drum beat.mp3'
import Audio3 from './assets/Acoustic loop.mp3'
export const user = $state({
    name: 'Ethan Chaplin',
    goals: ["Practice picking", "Practice chord shapes", "GEE", "TAR"],
    currentDate: dayjs(),
    entries: [
      {
        date: 'September 3, 2025',
      },
      {
        date: 'September 4, 2025',
      },
      {
        date: 'September 7, 2025',
      },
      {
        date: 'September 10, 2025',
      },
      {
        date: 'September 15, 2025',
      },
      {
        date: 'September 18, 2025',
        journal: "",
        audioFiles: [Audio3, Audio2, Audio],
        goals: ["Practice picking"],
      },
    ]
});