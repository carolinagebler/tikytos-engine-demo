"use strict";

/** Synthetic, dependency-free demo of turn-free adventure state management. */
const AREAS = Object.freeze(["Cursed Barn", "Abandoned Farm", "Slaughterhouse"]);
const ROLES = Object.freeze(["guardian", "scout", "healer", "builder", "ranger"]);
const STAGES = Object.freeze(Array.from({ length: 9 }, (_, index) => Object.freeze({
  number: index + 1,
  area: AREAS[Math.floor(index / 3)],
  objective: index === 8 ? "defeat-boss" : "reach-exit",
})));

function party(players = []) {
  if (!Array.isArray(players) || players.length > 15 ||
      !players.every(name => typeof name === "string" && name.trim())) {
    throw new TypeError("Players must be a list of up to 15 nonempty names");
  }
  if (new Set(players.map(name => name.trim().toLowerCase())).size !== players.length) {
    throw new TypeError("Player names must be unique");
  }
  return Array.from({ length: 15 }, (_, i) => ({
    slot: i + 1,
    role: ROLES[i % ROLES.length],
    controller: i < players.length ? "human" : "bot",
    name: i < players.length ? players[i].trim() : "Companion " + (i + 1),
  }));
}

function startRun(players = []) {
  return {
    currentStage: 1,
    finished: false,
    party: party(players),
    inventory: [],
    upgrades: [],
  };
}

function takeItem(state, itemId) {
  if (state.finished) throw new Error("Run is complete");
  if (typeof itemId !== "string" || !itemId.trim()) throw new TypeError("Invalid item");
  if (state.inventory.includes(itemId)) return state;
  return { ...state, inventory: [...state.inventory, itemId] };
}

function selectUpgrade(state, upgradeId) {
  const allowed = ["shield", "healing", "speed"];
  if (state.finished) throw new Error("Run is complete");
  if (!allowed.includes(upgradeId)) throw new TypeError("Unknown upgrade");
  if (state.upgrades.includes(upgradeId)) return state;
  return { ...state, upgrades: [...state.upgrades, upgradeId] };
}

function completeStage(state, completedObjective) {
  if (state.finished) throw new Error("Run is complete");
  const stage = STAGES[state.currentStage - 1];
  if (!stage || completedObjective !== stage.objective) {
    throw new Error("Stage objective not satisfied");
  }
  const finished = state.currentStage === STAGES.length;
  return { ...state, currentStage: finished ? state.currentStage : state.currentStage + 1, finished };
}

module.exports = { AREAS, ROLES, STAGES, party, startRun, takeItem, selectUpgrade, completeStage };
