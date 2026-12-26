// Read-only snapshots use the same step, selected parts and instrument values as the bench.
export function previewSteps(item, t) {
  const local = (s) => {
    const [en, si] = s.split(' / ');
    return t(en, si || en);
  };
  return item.actions.map((action, step) => {
    const done = action.kind === 'place' ? Array.from({ length: action.count }, (_, k) => k) : [];
    const value = action.target ?? 0;
    const answer =
      action.kind === 'tool'
        ? local(action.options[0])
        : action.kind === 'switches'
          ? (action.labels ?? [t('Coil', 'දඟරය'), t('Load', 'භාරය')])
              .map((name, k) => {
                const bit = (value >> k) & 1;
                return (
                  name + ' ' + (action.stateText?.(Boolean(bit), t) ?? action.states?.[bit] ?? bit)
                );
              })
              .join(' · ')
          : action.kind === 'place'
            ? `${done.length} / ${action.count}`
            : `${value} ${action.unit || ''}`;
    return {
      action,
      label: String(step + 1),
      body: local(action.prompt),
      example: local(action.reason),
      answer,
      pose: [item.id, step, done, value],
    };
  });
}
export function moment(progress, count) {
  const scaled = Math.min(1, Math.max(0, progress)) * count;
  const index = Math.min(count - 1, Math.floor(scaled));
  return { index, fraction: scaled - index };
}

// Discrete changes keep the 3D software renderer idle between actual instrument changes.
export function previewPose(view, progress) {
  const [id, step, parts, end] = view.pose;
  const a = view.action;
  const phase = Math.min(1, Math.max(0, (progress - 0.06) / 0.56));
  if (a.kind === 'place') return [id, step, parts.slice(0, Math.round(phase * parts.length)), end];
  if (a.kind === 'switches') return [id, step, [], phase < 0.5 ? (a.start ?? 0) : end];
  if (a.kind !== 'dial' || phase === 1) return view.pose;
  const start = a.start ?? a.min;
  const steps = Math.round((end - start) / a.step);
  const value = start + Math.round((steps * Math.round(phase * 14)) / 14) * a.step;
  return [id, step, [], +value.toFixed(6)];
}
