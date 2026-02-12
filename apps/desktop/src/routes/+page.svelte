<script lang="ts">
  import { createDemoSnapshot } from "$lib/runtime/demo-state";

  const { snapshot, plugins } = createDemoSnapshot();
  const locked = new Map(snapshot.badges.map((badge) => [badge.heroId, badge]));

  const heroes = [
    "abathur",
    "arthas",
    "diablo",
    "jaina",
    "malfurion",
    "muradin",
    "raynor",
    "rehgar",
    "stitches",
    "valla"
  ];
</script>

<svelte:head>
  <title>hots-overlay desktop host</title>
</svelte:head>

<main>
  <h1>Meta Madness Draft Overlay</h1>
  <p>Registered plugins: {plugins.map((plugin) => plugin.name).join(", ")}</p>

  <section class="grid" aria-label="hero grid preview">
    {#each heroes as hero}
      {@const badge = locked.get(hero)}
      <article class:locked={Boolean(badge)}>
        <strong>{hero}</strong>
        {#if badge}
          <span class="tag">{badge.text}</span>
          <small>{badge.reason}</small>
        {/if}
      </article>
    {/each}
  </section>

  <section>
    <h2>Series picks</h2>
    <ul>
      {#each snapshot.panelRows as row}
        <li>{row.heroId} - game {row.gameNumber} - {row.teamId}</li>
      {/each}
    </ul>
  </section>
</main>

<style>
  :global(body) {
    margin: 0;
    font-family: "IBM Plex Sans", "Segoe UI", sans-serif;
    background: linear-gradient(180deg, #f8fafc, #e2e8f0);
    color: #0f172a;
  }

  main {
    max-width: 960px;
    margin: 0 auto;
    padding: 2rem 1.25rem 3rem;
  }

  h1 {
    margin-bottom: 0.25rem;
    font-size: 1.8rem;
  }

  .grid {
    margin-top: 1rem;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 0.75rem;
  }

  article {
    border: 1px solid #cbd5e1;
    border-radius: 12px;
    padding: 0.8rem;
    background: #fff;
    min-height: 84px;
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
  }

  article.locked {
    border-color: #b91c1c;
    background: #fef2f2;
  }

  .tag {
    display: inline-block;
    width: fit-content;
    font-size: 0.72rem;
    letter-spacing: 0.04em;
    font-weight: 700;
    color: #fff;
    background: #b91c1c;
    border-radius: 999px;
    padding: 0.2rem 0.5rem;
  }

  small {
    color: #475569;
  }

  ul {
    padding-left: 1rem;
  }
</style>
