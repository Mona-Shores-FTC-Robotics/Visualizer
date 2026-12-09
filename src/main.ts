import "@fontsource-variable/instrument-sans";
import "./app.css";
import "./lib/auto/auto.css";
import { mount } from "svelte";
import App from "./App.svelte";
import { registerOfflineCopy } from "./lib/offlineCopy";

const app = mount(App, { target: document.body });

// The offline copy (public/sw.js), from this page or the planning page alike.
registerOfflineCopy();

export default app;
