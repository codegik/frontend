<script>
  import { store } from '../store/store.js';

  let count = store.getState().count;

  store.subscribe(state => {
    count = state.count;
  });
</script>

<div style="border: 2px solid #ff3e00; padding: 20px; margin: 10px;">
  <h2>⚡ Svelte Component</h2>
  <p>Count: {count}</p>
  <button on:click={() => store.increment()}>
    Increment from Svelte
  </button>
</div>
