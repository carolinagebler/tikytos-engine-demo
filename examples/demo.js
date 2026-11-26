"use strict";
const { startRun, takeItem, selectUpgrade, completeStage, STAGES } = require("../src/engine");
let run = startRun(["Ana", "Ben"]);
run = takeItem(run, "barn-key");
run = selectUpgrade(run, "healing");
for (const stage of STAGES) run = completeStage(run, stage.objective);
console.log(JSON.stringify({ finished: run.finished, players: run.party.filter(x => x.controller === "human").length, items: run.inventory, upgrades: run.upgrades }, null, 2));
