# Matrix

**A world for every life. It begins with sound.**

[中文](README.md) · [Quick start](#quick-start) · [World concept (中文)](docs/01-WORLD-CONCEPT.md) · [Build brief (中文)](docs/02-BUILD-BRIEF.md)

It’s eight in the morning in Queens. The radiator knocks three times.

“I’ll go downstairs and take a look.”

Someone’s fumbling for keys in the hallway. Shelly, your neighbor, is late for work. She plans to call the building superintendent tonight. Should she mention your radiator too?

At that same moment, it’s nine in the evening in Qianhai, Shenzhen. In a café by the water, Lan is waiting for a recording. Tomorrow, she wants her audience to hear New York waking up.

**What happens tomorrow if you do nothing?**

Shelly still makes the call. If the recording never arrives, Lan finds something else to play. When you return, their lives have moved on.

## The idea

Matrix is a community-built world you enter by speaking and explore by listening. Its working title is **Through Your Word**. We want you to be able to put on headphones, say something ordinary, and step into a life already in progress.

- **Find your way by ear.** The radiator fades behind you. Your footsteps echo in the stairwell. If you get lost, ask “Where am I?”
- **Give people lives of their own.** A neighbor has a shift to get to. She can decline a request or remember a promise you made yesterday.
- **Connect distant places through real consequences.** If you hear a Queens bus in a Shenzhen café, someone recorded it, someone sent it, and it arrived in time.
- **Build one street at a time.** Someone knows how a station echoes. Someone else knows when the bakery opens. Both should be able to contribute.

## Quick start

This single-player browser prototype requires Node.js 20 or later. It has no third-party runtime dependencies and needs no API key.

```sh
git clone https://github.com/etfromchina/matrix.git
cd matrix
npm start
```

Open the [local app](http://127.0.0.1:4173). The interface and narration are in Chinese. Select **English** in the speech recognition menu, click the microphone, and wait for narration to finish before speaking. Say “Stop listening” to pause. You can also type or use the on-screen actions.

### First story · The sound of a city waking up

| Try saying | Listen for |
| --- | --- |
| “Go downstairs” → “Add me” | Reload the page. Does Shelly remember your answer? |
| “Go to the corner store” → “Send it” | Remember the sound of the bell and the first bus. |
| “Go to Shenzhen” → “Exit” → “Go to the café” | The journey takes 21 hours in the world. What did Lan play? |
| “Return to New York” | Did a maintenance receipt arrive under your door? |

Click **重新开始** to start over. This time, tell Shelly “No, thanks” and leave the store without sending the tape. Compare the two screenings and what you find back home.

## How the world remembers

“Add me” gives Shelly permission to include your name. A maintenance request and a completed repair are separate events. Our aim is for AI to interpret what you mean while the world engine checks what can happen and records what actually happened.

The prototype uses a small set of Chinese and English intent rules and hand-written dialogue. Both cities share a clock, displayed in local time. When you reopen the page, the engine processes due events in order.

| Event | Current rule |
| --- | --- |
| Maintenance | Ten hours after the story starts, Shelly files a request. She includes your name only with your consent. The repair is still pending. |
| Delivery | The recording takes one hour to reach Qianhai after Jo sends it from the store. |
| Screening | The program is set twenty hours after the story starts. A late arrival cannot rewrite the screening. |

[World engine](src/world.js) · [Places and connections](src/places.js) · [Sound synthesis](web/audio.js) · [Test notes (中文)](docs/verification.md)

## Connect a new place

Add a pier to the square in Qianhai. Run these commands from the repository root and restart the server.

```sh
cp examples/pier.json content/pier.json
npm run check
npm test
```

From the square, say “Go to the pier” and then “Back to the square.” The [example pack](examples/pier.json) uses `links` to add a route from the square and `exits` for the return trip. You can change place descriptions, aliases and paths, or reuse existing sounds. New story logic and sound designs still require code changes.

## What comes next

- **Playtesting.** The prototype has six places across two cities. We want first-time players to try both routes with their eyes closed and tell us where they get lost, misheard, or kept waiting. Open-ended dialogue, interruption and clarification are future work.
- **Privacy.** Progress stays in the current browser. There is no shared multiplayer state. The app does not save raw speech or transcripts. Your browser or operating system may use online services for recognition or speech synthesis.
- **Contributing.** Web Audio synthesizes the soundscapes and the in-story tape. We want people to contribute sounds, characters and neighborhoods independently. Use only material you have rights to share, document its origin and license, and exclude private conversations and personal information. Project licensing is still undecided.

Run `npm run export` to build `dist/matrix.html`. Browsers may restrict storage or microphone access in local files. Use the local server for voice testing.
