// Tideforge Ascent II — roguelike deckbuilder dossier entry.
// Dependency-free: prints the game name and exact feature numbers.
// The playable game is the single self-contained file game/index.html.
const game = {
  name: "Tideforge Ascent II",
  genre: "roguelike deckbuilder",
  cards: 72,
  classes: ["Tide", "Ember", "Grove"],
  relics: 16,
  potions: 8,
  foes: 18,
  events: 6,
  acts: 3,
  floorsPerAct: 12,
  signature: "Forge Fusion: weld 2 deck cards into 1 fused card with combined stats and averaged cost",
  play: "open game/index.html in any browser (seeded, deterministic, no network)",
};
console.log(game.name + " — " + game.genre);
console.log(
  game.cards + " cards (" + game.classes.join("/") + "), " +
  game.relics + " relics, " + game.potions + " potions, " +
  game.foes + " foes with labelled intent, " + game.events + " events, " +
  game.acts + " acts x " + game.floorsPerAct + " floors + boss per act"
);
console.log("Signature: " + game.signature);
console.log("Play: " + game.play);
