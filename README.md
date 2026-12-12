# Tideforge Ascent II — Roguelike Deckbuilder

A complete roguelike deckbuilder in one self-contained HTML file. Built for the make.fun bounty: https://make.fun/competitions/best-roguelike-deckbuilder-game-20261212-1600

## Exact content numbers

- 72 cards across 3 classes (Tide, Ember, Grove — 24 each; common / uncommon / rare)
- 16 relics, each with a real gameplay hook
- 8 potions
- 18 foes (6 per act), every foe shows a labelled intent chip: next move name + exact damage
- 3 acts x 12 floors of branching map, boss on floor 12 of each act
- 6 events, a shop with card removal, a full codex/collection screen
- Signature mechanic — Forge Fusion: at forge, rest and event nodes, weld any 2 deck cards into 1 fused card with combined stats and averaged cost, with a side-by-side preview before confirming

## How to play

Open `game/index.html` in any browser. No network, no assets, no build step.

1. Pick a node on the current floor: fight, elite, shop, rest, event, or forge.
2. In combat you draw 5 cards, have 3 Energy, and the enemy intent chip tells you exactly what hits next turn — block it, weaken it, or kill first.
3. Win fights to draft 1 of 3 reward cards (or skip), earn gold, potions, and relics from elites and bosses.
4. Use Forge Fusion to shrink your deck into fewer, stronger fused cards.
5. Beat the floor-12 boss of all 3 acts to ring the Worldtide Bell.

Runs are deterministic: the same `?seed=` value always produces the same run (default seed 492).

## Screenshots

- `screenshots/combat.png` — elite combat with intent chip, hand, block/energy
- `screenshots/map.png` — branching 12-floor act map
- `screenshots/forge.png` — Forge Fusion side-by-side preview
- `screenshots/reward.png` — 3-card reward draft with rarity colours

## Run the dossier

`node main.ts` prints the game name and feature numbers (dependency-free).

## License

MIT
