# Snuffed Out

A hidden-traitor party game for the browser. Little lantern folk keep a lighthouse running at night, and someone is secretly putting out flames. Do your chores, watch the others, and vote the Snuffer onto the rowboat.

**[Play it here](https://andreasgraykristoffersen.github.io/snuffed-out/)**

![Menu](screenshots/menu.jpg)

| In the lighthouse | On the ferry | Dawn chase | After a vote |
|---|---|---|---|
| ![Playing](screenshots/play.jpg) | ![The ferry](screenshots/ferry.jpg) | ![Dawn chase](screenshots/chase.jpg) | ![The rowboat](screenshots/vote.jpg) |

## What's in it

- Play alone against bots, or with friends (up to 10 lanterns, bots fill empty seats)
- Two ways to play: Secret Snuffer with meetings and votes, or Dawn chase, where everyone knows the Snuffer and has to stay lit until sunrise
- Two places, a lighthouse and an old ferry, with 13 rooms each and 12 chore mini-games
- Six Snuffer powers: Snuff, Smoke, Gust, Fog, Puppet and Echo
- One gift for each Keeper: Flare (see far), Tracks (see footprints), Dash (run fast) or a pocket bell (call a meeting from anywhere)
- Snuffed players drift on as wisps, finish chores and can leave a glimmer that everyone sees into
- Storm nights, where lightning shows everyone more for a moment
- A recap after each match: who snuffed whom, where, and who voted well
- Meetings with typed chat. Bots understand simple sentences, and Snuffer bots lie.
- Match options, lantern colours and toppers, and music that is made up as it plays
- Works with keyboard or touch

## Controls

| Action | Key |
|---|---|
| Move | WASD, arrows, or drag |
| Use, report, ring the bell | E or Space |
| Keeper gift, or glimmer as a wisp | Q |
| Snuff / Smoke / Gust | Q / F / G |
| Fog / Puppet / Echo | C / R / T |
| Quick signs (Hi, !, ?, heart) | 1 to 4 |
| Map | M |

## Playing with friends

Press **Play with friends**, open a house, then send the invite link or the 4-letter code. If someone drops out, a bot plays for them until they join again and take their seat back. The host's browser runs the match, so it ends if the host leaves.

Players connect directly to each other (WebRTC), so their browsers can see each other's IP addresses. [PeerJS](https://peerjs.com)'s free public server introduces them. Some strict networks block this.

For the same Wi-Fi with no outside server, install [Node.js](https://nodejs.org), then run:

```
node play.js
```

Open the address it prints on each device.

The host sends the full match state to everyone, so a player who digs into browser tools could find the Snuffer. Play with people you trust.

## Code

`index.html` is the whole game, with no build step. `play.js` is the optional Wi-Fi server.
