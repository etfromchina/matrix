# Matrix

**A world for every life. It begins with sound.**

[中文](README.md) · [Contribute](CONTRIBUTING.md#english) · [Propose a world idea](https://github.com/etfromchina/matrix/issues/new?template=world.md) · [Quick start](#quick-start)

Matrix is an open world built by its community. **You can create the people who live here, shape the terrain beneath them, build the objects they touch, and propose the laws of their universe.** Together, these form a world model that describes what exists, how things interact, and what changes over time.

Audio is our first way of experiencing that world. Put on headphones, say “I’ll go downstairs,” and step into a place where life is already underway. We call this first experience **Through Your Word**.

## How many people does it take to build a pier?

One person sketches the shoreline and the steps. Another describes the tides. Someone works out when the lowest step will flood. Someone else designs a ramp around it. A sound designer brings the waves closer to your feet. Even with no characters present, the pier changes throughout the day.

**Mute the audio and the tide still rises.** A future map, visual scene, or haptic interface should reflect the same water level, accessible paths, and history.

| What you can shape | A question to explore |
| --- | --- |
| Environments and ecosystems | How do terrain, wind, seasons, and vegetation change a trail? |
| Physical scenes | How do doors, steps, ramps, and moving objects affect passage, collisions, and the way sound travels? |
| Laws of the universe | Does gravity vary by region? If two places experience time at different rates, how can a message cross the boundary and still arrive after it was sent? |
| Life and society | A tide changes the ferry schedule. Who finds out? Who waits for you? |
| Perception and expression | With your eyes closed, can you tell how long a hallway is, whether a door is open, or where to step next? |

**You can start with a question.** We welcome local knowledge, field observations, physics, architecture, sound design, writing, engineering, and playtesting. [Describe an idea in a few sentences](https://github.com/etfromchina/matrix/issues/new?template=world.md) or [contribute a place, code, or a test](CONTRIBUTING.md#english). No coding experience is required to propose a change.

## What you can play today

The single-player prototype connects six places in Queens, New York and Qianhai, Shenzhen. It tracks local time, character schedules, events while you’re away, and consequences across cities. You can add places with JSON. New rules still require engine changes. Tides, physical simulation, and configurable laws are proposals. Each player has a personal save, with no live multiplayer yet.

At eight in the morning in Queens, Shelly plans to report a broken radiator. It’s already nine in the evening in Shenzhen, where Lan is waiting for a recording of New York waking up. Even if you do nothing, Shelly will make the call and Lan will choose a program for tomorrow’s screening.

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
- **Contributing.** Web Audio synthesizes the soundscapes and the in-story tape. Use only material you have rights to share, document its origin and license, and exclude private conversations and personal information. Project licensing is still undecided.

Run `npm run export` to build `dist/matrix.html`. Browsers may restrict storage or microphone access in local files. Use the local server for voice testing.

[World model and examples](docs/03-WORLD-MODEL.md#english) · [Original concept (中文)](docs/01-WORLD-CONCEPT.md) · [Prototype brief (中文)](docs/02-BUILD-BRIEF.md)
