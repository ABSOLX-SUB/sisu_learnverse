// The Blender export has one independent hierarchy per teacher. Copy its original
// binary data (including sparse facial expressions) without re-encoding geometry.
import { readFileSync, writeFileSync } from 'node:fs';

const source = readFileSync('public/assets/faculty.glb');
const end = 20 + source.readUInt32LE(12);
const doc = JSON.parse(source.subarray(20, end));
const data = source.subarray(end + 8);
if (doc.buffers.length !== 1 || doc.skins || doc.animations || doc.images)
  throw Error('Unexpected faculty export. Check the split before publishing.');

function extract(root) {
  const out = { ...doc, nodes: [], meshes: [], accessors: [], bufferViews: [] };
  const chunks = [];
  let length = 0;
  function view(index) {
    const v = doc.bufferViews[index], start = v.byteOffset ?? 0;
    const id = out.bufferViews.push({ ...v, byteOffset: length }) - 1;
    const pad = (4 - v.byteLength % 4) % 4;
    chunks.push(data.subarray(start, start + v.byteLength), Buffer.alloc(pad));
    length += v.byteLength + pad;
    return id;
  }
  const copied = new Map();
  function accessor(index) {
    if (copied.has(index)) return copied.get(index);
    const a = structuredClone(doc.accessors[index]);
    if (a.bufferView != null) a.bufferView = view(a.bufferView);
    if (a.sparse) {
      for (const part of [a.sparse.indices, a.sparse.values])
        part.bufferView = view(part.bufferView);
    }
    const id = out.accessors.push(a) - 1;
    copied.set(index, id);
    return id;
  }
  function node(index) {
    const n = { ...doc.nodes[index] };
    if (n.children) n.children = n.children.map(node);
    if (n.mesh != null) {
      const mesh = structuredClone(doc.meshes[n.mesh]);
      for (const p of mesh.primitives) {
        if (p.indices != null) p.indices = accessor(p.indices);
        for (const attrs of [p.attributes, ...(p.targets ?? [])])
          for (const key of Object.keys(attrs)) attrs[key] = accessor(attrs[key]);
      }
      n.mesh = out.meshes.push(mesh) - 1;
    }
    return out.nodes.push(n) - 1;
  }
  out.scene = 0;
  out.scenes = [{ nodes: [node(root)] }];
  out.buffers = [{ byteLength: length }];
  const json = Buffer.from(JSON.stringify(out));
  const padding = Buffer.alloc((4 - json.length % 4) % 4, 32);
  const header = Buffer.from(source.subarray(0, 20));
  const bin = Buffer.from(source.subarray(end, end + 8));
  header.writeUInt32LE(28 + json.length + padding.length + length, 8);
  header.writeUInt32LE(json.length + padding.length, 12);
  bin.writeUInt32LE(length);
  return Buffer.concat([header, json, padding, bin, ...chunks]);
}

for (const root of doc.scenes[doc.scene].nodes) {
  const [, id] = /^Faculty(\d+)$/.exec(doc.nodes[root].name);
  writeFileSync('public/assets/mentor' + id + '.glb', extract(root));
}
