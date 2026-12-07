// Auto Match Planning (match.html): two of our Autos run together, built in so it works offline.
import "../lib/oldBrowsers";
import "@fontsource-variable/instrument-sans";
import "../app.css";
import { mount } from "svelte";
import MatchPage from "./MatchPage.svelte";

export default mount(MatchPage, { target: document.body });
