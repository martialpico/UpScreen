/// <reference types="vite/client" />

declare namespace preact.JSX {
  interface IntrinsicElements {
    "wistia-player": {
      "media-id": string;
      aspect?: string;
      "player-color"?: string;
      class?: string;
    };
  }
}
