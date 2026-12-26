// Only the Pages build opts into browser-only features. A failed session
// request on the Node app must never fall back to a local sign-in.
export const hostedPreview = globalThis.document?.documentElement?.dataset?.hosting === 'pages';
