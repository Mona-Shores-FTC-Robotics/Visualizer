<script lang="ts">
  /**
   * Run with us (with-us.html): the one page a partner needs. Watch our Autos (the Auto Playbook, on the team site),
   * plan with us (Auto Match Planning), download our .pp files, and send us theirs: a file of any
   * kind or a note, with their team number, through our Google Form (src/partner/send.ts). It lands
   * in the inbox on our planning page.
   */
  import { publicAsset } from "../utils/publicAsset";
  import { HIDDEN } from "../match/autos";
  import { encodeSend, submitSend } from "../partner/send";

  const PLAYBOOK = "https://mona-shores-ftc-robotics.github.io/playbook/";

  /** Our Autos on biobuzz master, as built into the site (scripts/refresh-match-autos.mjs). */
  const FILES = import.meta.glob("../match/autos/*.pp", {
    query: "?raw",
    import: "default",
    eager: true,
  }) as Record<string, string>;
  const ours = Object.entries(FILES)
    .map(([path, text]) => ({ file: path.replace(/^.*\//, ""), text }))
    .filter(({ file }) => !HIDDEN.includes(file))
    .map(({ file, text }) => {
      let name = file.replace(/\.pp$/, "");
      try {
        name = JSON.parse(text)?.auto?.exportName || name;
      } catch {
        /* keep the file's name */
      }
      return { file, name, text };
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  function download(file: string, text: string) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([text], { type: "application/json" }),
    );
    a.download = file;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  let team = $state("");
  let file = $state<File | null>(null);
  let note = $state("");
  let sending = $state(false);
  let sent = $state<string | null>(null);
  let problem = $state<string | null>(null);
  const teamNumber = $derived(
    /^\d{1,5}$/.test(team.trim()) ? Number(team.trim()) : null,
  );
  const ready = $derived(
    !!teamNumber && (!!file || note.trim().length > 0) && !sending,
  );

  async function send(event: SubmitEvent) {
    event.preventDefault();
    if (!ready || !teamNumber) return;
    sending = true;
    problem = null;
    try {
      const text = file ? await file.text() : "";
      const answer = await encodeSend({
        name: file?.name ?? "",
        note: note.trim(),
        text,
      });
      await submitSend(teamNumber, answer);
      sent = file ? file.name : "your note";
      file = null;
      note = "";
    } catch (error) {
      problem =
        error instanceof Error
          ? error.message
          : "Could not send. Are you online?";
    } finally {
      sending = false;
    }
  }
</script>

<main class="page">
  <header>
    <img
      src={publicAsset("/autos/mona-shores-logo-dark.svg")}
      alt="Ultraviolet 20245 and Infrared 19429"
    />
    <h1>Running Auto with us?</h1>
  </header>

  <nav class="big">
    <a href={PLAYBOOK}>
      <b>Watch our Autos</b>
      <span>What we run, and what we need from you</span>
    </a>
    <a href="match.html">
      <b>Plan with us</b>
      <span>Our Auto beside yours, on one field</span>
    </a>
  </nav>

  <section aria-labelledby="send-h">
    <h2 id="send-h">Send us your Auto</h2>
    {#if sent}
      <p class="ok" role="status">
        Sent {sent}. Thanks! Come find us in the pit.
      </p>
      <button type="button" class="link" onclick={() => (sent = null)}
        >Send another</button
      >
    {:else}
      <form onsubmit={send}>
        <label>
          Team number
          <input
            inputmode="numeric"
            autocomplete="off"
            maxlength="5"
            placeholder="12345"
            bind:value={team}
          />
        </label>
        <label>
          Your Auto: a Pedro .pp, code, or any text file
          <input
            type="file"
            onchange={(e) =>
              (file = (e.currentTarget as HTMLInputElement).files?.[0] ?? null)}
          />
        </label>
        <label>
          Or tell us (start, when you shoot, where and when you park)
          <textarea rows="3" maxlength="1500" bind:value={note}></textarea>
        </label>
        <button type="submit" disabled={!ready}
          >{sending ? "Sending…" : "Send"}</button
        >
        {#if problem}<p class="warn" role="alert">{problem}</p>{/if}
      </form>
    {/if}
  </section>

  <details>
    <summary>Download our Autos (.pp)</summary>
    <ul>
      {#each ours as auto (auto.file)}
        <li>
          <button
            type="button"
            class="link"
            onclick={() => download(auto.file, auto.text)}>{auto.name}</button
          >
        </li>
      {/each}
    </ul>
  </details>
</main>

<style>
  :global(body) {
    margin: 0;
    background: #0f0f14;
    color: #eceef2;
    font-family: "Instrument Sans Variable", system-ui, sans-serif;
  }
  .page :global(*),
  .page {
    box-sizing: border-box;
  }
  .page {
    max-width: 520px;
    margin: 0 auto;
    padding: 16px 16px 40px;
    display: grid;
    gap: 18px;
  }
  header {
    display: grid;
    gap: 6px;
  }
  header img {
    height: 56px;
    width: auto;
    justify-self: start;
  }
  h1 {
    margin: 0;
    font-size: 26px;
  }
  h2 {
    margin: 0 0 10px;
    font-size: 19px;
  }
  .big {
    display: grid;
    gap: 10px;
  }
  .big a {
    display: grid;
    gap: 2px;
    padding: 14px 16px;
    border-radius: 14px;
    background: #1b1d26;
    border: 1px solid #2c2f3b;
    color: inherit;
    text-decoration: none;
  }
  .big b {
    font-size: 18px;
  }
  .big span {
    color: #a3a8b5;
    font-size: 14px;
  }
  section {
    padding: 14px 16px;
    border-radius: 14px;
    background: #1b1d26;
    border: 1px solid #2c2f3b;
  }
  form {
    display: grid;
    gap: 12px;
  }
  label {
    min-width: 0;
    display: grid;
    gap: 6px;
    font-size: 14px;
    color: #c5c9d3;
  }
  input,
  textarea {
    width: 100%;
    min-width: 0;
    font: inherit;
    font-size: 16px;
    color: inherit;
    background: #0f0f14;
    border: 1px solid #3a3e4c;
    border-radius: 10px;
    padding: 10px 12px;
  }
  button[type="submit"] {
    font: inherit;
    font-weight: 700;
    font-size: 17px;
    min-height: 48px;
    border: 0;
    border-radius: 12px;
    background: #d6336c;
    color: #fff;
    cursor: pointer;
  }
  button[type="submit"]:disabled {
    opacity: 0.45;
    cursor: default;
  }
  .link {
    font: inherit;
    background: none;
    border: 0;
    padding: 4px 0;
    color: #7fb2ff;
    cursor: pointer;
    text-align: left;
  }
  .ok {
    color: #4ade80;
    font-weight: 700;
    margin: 0;
  }
  .warn {
    color: #ff8f8f;
    margin: 0;
  }
  details summary {
    cursor: pointer;
    color: #a3a8b5;
  }
  ul {
    margin: 8px 0 0;
    padding-left: 18px;
  }
</style>
