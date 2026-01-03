import './style.css';

document.querySelector('#app').innerHTML = `
  <main>
    <header class="box-border">
        <nav class="bg-fuchsia-600 p-5">
          <div class="brand-apps">
            <h1 class="text-white font-bold text-xl text-center">Podomoro Timer</h1>
          </div>
        </nav>
    </header>
    <div class="podomoro border max-w-200 mx-auto my-30 p-5 flex flex-col items-center gap-3">
      <h2 id="podomoro-mode">Focus Time</h2>
      <h1 id="podomoro-time">25:00</h1>

      <button id="start">Start</button>
      <button id="pause">Pause</button>
      <button id="reset">Reset</button>
    </div>
  </main>
`
