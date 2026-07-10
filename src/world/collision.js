// Axis-separated collision against a list of Box3 colliders (X/Z only) plus a
// circular island boundary. Lets the character slide along walls.
export function resolveMovement(current, desired, radius, colliders, boundaryRadius) {
  const pos = current.clone();

  pos.x = desired.x;
  if (hitsAny(pos, radius, colliders)) pos.x = current.x;

  pos.z = desired.z;
  if (hitsAny(pos, radius, colliders)) pos.z = current.z;

  const d = Math.hypot(pos.x, pos.z);
  if (d > boundaryRadius) {
    const s = boundaryRadius / d;
    pos.x *= s;
    pos.z *= s;
  }
  return pos;
}

function hitsAny(pos, radius, colliders) {
  for (const box of colliders) {
    if (
      pos.x > box.min.x - radius &&
      pos.x < box.max.x + radius &&
      pos.z > box.min.z - radius &&
      pos.z < box.max.z + radius
    ) {
      return true;
    }
  }
  return false;
}
