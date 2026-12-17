/** explains the result of a sandstorm choice */
export function getStormOutcome(choice, before, after) {
  const daysPassed = after.days_elapsed - before.days_elapsed;
  const waterUsed = before.water - after.water;
  const saltLost = before.salt - after.salt;

  let message;

  if (choice === "wait") {
    message = "Your caravan sheltered until the storm passed.";
  } else if (choice === "guide") {
    message = "Your guide led your caravan to shelter.";
  } else if (after.camels < before.camels) {
    message = `Your caravan bravely pushed through the storm, but lost a camel along the way. Salt lost: ${saltLost} slabs.`;
  } else {
    message =
      "Your caravan braved the storm and pushed through without losing camels or salt.";
  }

  return `${message} Days passed: ${daysPassed}. Waterskins used: ${waterUsed}.`;
}

/** explains the result of an oasis choice */
export function getOasisOutcome(choice, before, after) {
  const daysPassed = after.days_elapsed - before.days_elapsed;
  const waterAdded = Math.max(0, after.water - before.water);
  const waterUsed = Math.max(0, before.water - after.water);

  let message;

  if (choice === "continue") {
    message = "Your caravan left the oasis without collecting water.";
  } else if (choice === "guide") {
    message = "Your guide helped you collect water safely.";
  } else if (daysPassed > 0) {
    message = `The pool water was contaminated. Your caravan gained no usable water and had to stop to recover, costing you precious water.`;
  } else {
    message = "The pool water was safe to collect.";
  }

  return `${message} Days passed: ${daysPassed}. Waterskins added: ${waterAdded}. Waterskins used: ${waterUsed}.`;
}
