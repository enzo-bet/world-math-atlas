// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  theorem: { n: "Theorems", count: 1486, min: 3, person: 0, f: ["Field", "Named after", "Proved by"] },
  problem: { n: "Conjectures and open problems", count: 439, min: 2, person: 0, f: ["Field", "Named after", "Proposed by"] },
  mathconcept: { n: "Mathematical ideas, shapes and constants", count: 475, min: 12, person: 0, f: ["Field", "Named after"] },
  shape: { n: "Shapes, polygons and solids", count: 375, min: 10, person: 0, f: ["Faces", "Type of"] },
  branch: { n: "Branches of mathematics", count: 120, min: 12, person: 0, f: ["Part of", "Studies"] },
  algorithm: { n: "Algorithms", count: 411, min: 3, person: 0, f: ["Inventor", "Field"] },
  mathematician: { n: "Mathematicians", count: 596, min: 30, person: 1, f: ["Known for", "Field", "Awards"] }
};
