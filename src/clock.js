// Local getters use the visitor's current device time zone, including DST.
export function readings(now) {
  const s = now.getSeconds(),
    m = now.getMinutes() + s / 60,
    h = (now.getHours() % 12) + m / 60;
  return [h / 12, m / 60, s / 60].map((turn) => -2 * Math.PI * turn);
}
export function localClock(hands, dateLabel) {
  let last = '';
  return function sync(now = new Date()) {
    const second = Math.floor(now.getTime() / 1000) + '/' + now.getTimezoneOffset();
    if (last === second) return false;
    last = second;
    readings(now).forEach((angle, i) => (hands[i].rotation.z = angle));
    const text = now.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    if (dateLabel.textContent !== text) dateLabel.textContent = text;
    return true;
  };
}
