// Shared hardware for both training benches. Keep the working plane at y = 0.
export function worktop(frame, trim, mat) {
  const parts = [
    [0, -0.25, 0, 6, 0.45, 4.15, frame, -1, 0],
    [0, -0.035, 0, 6.08, 0.12, 4.23, trim, -1, 0],
    [0, -0.12, 0, 6.025, 0.043, 4.18, '38556c', -1, 0],
    [0, -0.426, 0, 6.02, 0.042, 4.17, '91a9ba', -1, 0],
  ];
  if (mat) parts.push([0, 0.035, 0, 5.34, 0.04, 3.6, mat, -1, 0]);
  for (const x of [-2.78, 2.78])
    for (const z of [-1.88, 1.88]) {
      parts.push(
        [x, -0.51, z, 0.34, 0.085, 0.34, '182435', 1, 0],
        [x, 0.033, z, 0.216, 0.022, 0.216, frame, 1, 0],
        [x, 0.053, z, 0.171, 0.033, 0.171, 'c7d7df', 0.83, 0],
        [x, 0.071, z, 0.113, 0.009, 0.022, frame, -1, x * z * 0.46],
      );
    }
  return parts;
}
