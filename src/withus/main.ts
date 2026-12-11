// Run with us (with-us.html): the page a partner reaches from our QR code or tinyurl.com/ftcautos.
import "../lib/oldBrowsers";
import "@fontsource-variable/instrument-sans";
import "../app.css";
import { mount } from "svelte";
import WithUs from "./WithUs.svelte";

export default mount(WithUs, { target: document.body });
