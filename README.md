# Tikytos Adventure — Public Engine Demonstration

This is a new, **standalone, synthetic** JavaScript sample of selected game-state mechanics related to the private Tikytos Adventure project. It is **not the original Tikytos game source**, a playable PWA, a multiplayer network implementation, or an app-store release. No original sprites, music, branded imagery, server keys or private game assets are included.

## What it includes

- A transparent, deterministic progression model with 9 stages in 3 areas.
- Five role types and 15 party slots; empty slots are represented as bots.
- Immutable inventory pickups, duplicate suppression and upgrade selection.
- Objective-gated stage progression and final completion.
- Six automated tests using the built-in Node.js test runner.

## Run locally

Requires Node.js 18 or later; there are no external packages.

    npm test
    npm run demo

## Relationship to the private app

The complete Tikytos project includes a browser/PWA and Capacitor mobile prototype, with PeerJS/WebRTC multiplayer, controls, playable levels and media assets. Those private files are deliberately not part of this demo. The model in this sample is simplified and should not be mistaken for a direct extraction of the private production code.

## Future safe release work

Audit media rights, project history, dependencies, networking security and client/server design. Release only approved original source and owned or permissively licensed resources.

## License

MIT; see LICENSE.
