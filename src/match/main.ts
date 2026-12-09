// Auto Match Planning (match.html): two of our Autos run together, built in so it works offline.
import "../lib/oldBrowsers";
import "@fontsource-variable/instrument-sans";
import "../app.css";
import { mount } from "svelte";
import MatchPage from "./MatchPage.svelte";
import { registerOfflineCopy } from "../lib/offlineCopy";

const page = mount(MatchPage, { target: document.body });

// The offline copy on its own: one load of this page on Wi-Fi saves everything it needs (sw.js
// reads offline-match.json, written by the build), so the pit tablets need not open the main
// Visualizer first.
registerOfflineCopy();

export default page;
