# Snuffed Out

A hidden-traitor party game for the browser. Little lantern folk keep a lighthouse running at night, and someone is secretly putting out flames. Do your chores, watch the others, and vote the Snuffer onto the rowboat.

**[Play it here](https://andreasgraykristoffersen.github.io/snuffed-out/)**

![Menu](screenshots/menu.jpg)

| In the lighthouse | After a vote |
|---|---|
| ![Playing](screenshots/play.jpg) | ![The rowboat](screenshots/vote.jpg) |

## What's in it

- Play alone against bots, or with friends (up to 10 lanterns, bots fill empty seats)
- 13 rooms and 12 chore mini-games
- Six Snuffer powers: Snuff, Smoke, Gust, Fog, Puppet and Echo
- Meetings with typed chat. Bots understand simple sentences, and Snuffer bots lie.
- Match options, lantern colours and toppers, and music that is made up as it plays
- Works with keyboard or touch

## Controls

| Action | Key |
|---|---|
| Move | WASD, arrows, or drag |
| Use, report, ring the bell | E or Space |
| Snuff / Smoke / Gust | Q / F / G |
| Fog / Puppet / Echo | C / R / T |
| Map | M |

## Playing with friends

Press **Play with friends**, open a house and share the 4-letter code. The host's browser runs the match, so it ends if the host leaves.

Players connect directly to each other (WebRTC), so their browsers can see each other's IP addresses. [PeerJS](https://peerjs.com)'s free public server introduces them. Some strict networks block this.

For the same Wi-Fi with no outside server, install [Node.js](https://nodejs.org), then run:

```
node play.js
```

Open the address it prints on each device.

The host sends the full match state to everyone, so a player who digs into browser tools could find the Snuffer. Play with people you trust.

## Code

`index.html` is the whole game, with no build step. `play.js` is the optional Wi-Fi server.
