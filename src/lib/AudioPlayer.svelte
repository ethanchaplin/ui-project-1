<script lang="ts">
    import Play from '../assets/play.svg';
    import Stop from '../assets/stop.svg';
    let { src } = $props();
    const audioContext = new window.AudioContext();
    let audioValues = $state([0, 0, 0]);
    let lengthSec = $state(0);
    let numSamples = $state(0);
    let numBins = 25;
    let amountPlayed = $state(1);
    let timeoutId = $state(-1);

    let playing = $state(false);
    fetch(src)
        .then(response => response.arrayBuffer())
        .then(arrayBuffer => audioContext.decodeAudioData(arrayBuffer))
        .then(audioBuffer => {
            const channelData = audioBuffer.getChannelData(0);
            const LINE_HEIGHT = 30;
            numSamples = channelData.length;

            const binSize = Math.floor(numSamples / numBins);
            lengthSec = numSamples / audioContext.sampleRate;
            let averages = [];
            for (let bin = 0; bin < numBins; bin += 1) {
                let sum = 0;
                for (let sample = 0; sample < binSize; sample += 1) {
                    sum += channelData[bin * binSize + sample];
                }
                const avg = sum / binSize;
                averages.push(avg);
            }
            let min = Math.min(...averages);
            let max = Math.max(...averages);
            const offset = 0 - min;
            max = max + offset;
            const scale = LINE_HEIGHT / max;
            const scaledValues = averages.map((val) => ((val + offset) * scale) + 5);
            audioValues = scaledValues;

            const audioElement = document.getElementById(`audio-${src}`) as HTMLAudioElement;
            const audioSource = audioContext.createMediaElementSource(audioElement);
            audioSource.connect(audioContext.destination);
        })
        .catch(error => console.error('Error loading or decoding audio:', error));
</script>

<main>
    <div class="audio-container">
        <audio id="audio-{src}" src="{src}" onended={() => {playing = false; amountPlayed = 1; clearInterval(timeoutId); timeoutId = -1;}}></audio>
        <div class="play-button" onclick="{() => {
                const audioElement = document.getElementById(`audio-${src}`) as HTMLAudioElement;
                console.log(lengthSec);
                if (timeoutId === -1) {
                    timeoutId = setInterval(() => {
                        amountPlayed += (100 / (lengthSec * 1000));
                    }, 100);
                }
                if (audioContext.state === "suspended") {
                    audioContext.resume(); 
                }
                if (playing) {
                    audioElement.pause();
                    playing = false;
                    clearInterval(timeoutId);
                    timeoutId = -1;
                }
                else {
                    if(amountPlayed === 1) {
                        amountPlayed = 0;
                    }
                    audioElement.play();
                    playing = true;
                }
            }
        }">
            <img src="{playing ? Stop : Play}">
        </div>
        <div class="waveform">
            {#each audioValues as val, i}
                <div class="audio-bar {
                    i > numBins * amountPlayed ? 'grey' : ''
                }" style="height: {val}px;">
                    
                </div>
            {/each}
        </div>
        <div class="length">
            <p>
                {Math.floor(lengthSec / 60).toString().padStart(2, "0")}:{Math.floor(lengthSec % 60).toString().padStart(2, "0")}
            </p>
        </div>
    </div>
</main>

<style>
    .audio-container {
        height: 40px;
        min-width: 70%;
        border-radius: 10px;
        background-color: #D9D9D9; 
        filter: drop-shadow(0px 1px 2px #000000aa);
        display: flex;
        align-items: center;
        justify-content: space-around;
    }
    .grey {
        background-color: #B3B3B3 !important;
    }
    .waveform {
        display: flex;
        gap: 5px;
        align-items: center;
    }
    .audio-bar {
        background-color: black;
        width: 4px;
        border-radius: 5px;
        transition: background-color linear 0.5s;
    }
    .play-button {
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
    }
</style>