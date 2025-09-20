function startTimer(callback, delay) {
  return setTimeout(callback, delay);
}

function clearTimer(pollTimers, pollId) {
  // Ensure pollTimers is a Map
  if (!(pollTimers instanceof Map)) {
    console.error("pollTimers is not a Map. Received:", typeof pollTimers);
    return;
  }

  const timer = pollTimers.get(pollId.toString());
  if (timer) {
    clearTimeout(timer);
    pollTimers.delete(pollId.toString());
  }
}

module.exports = { startTimer, clearTimer };