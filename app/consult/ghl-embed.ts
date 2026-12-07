/** GoHighLevel's embed script: sizes form iframes to their form and handles the post-submit redirect. */
export const FORM_EMBED_SCRIPT = "https://connect.ajautomate.co/js/form_embed.js";

/** Adds the embed script once per page load; safe to call from several pages. */
export function loadGhlEmbed() {
  if (document.querySelector(`script[src="${FORM_EMBED_SCRIPT}"]`)) return;
  const script = document.createElement("script");
  script.src = FORM_EMBED_SCRIPT;
  script.type = "text/javascript";
  document.body.appendChild(script);
}
