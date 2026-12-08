import { createRng } from "./seed";

/** Growth step of a node: root, trunk, branch, leaf. */
export type TreeLevel = 0 | 1 | 2 | 3;

export type TreeNode = {
	x: number;
	y: number;
	z: number;
	size: number;
	level: TreeLevel;
	parent: number | null;
	accent: boolean;
};

export type TreeEdge = {
	from: number;
	to: number;
	/** Step at which the edge draws in. Cross links in the crown come last. */
	step: TreeLevel;
	/** Phase of the pulse on this edge, 0 to 1. `null` for edges without a pulse. */
	pulse: number | null;
};

export type Tree = { nodes: TreeNode[]; edges: TreeEdge[] };

const BRANCHES: readonly (readonly [number, number, number])[] = [
	[-1.4, 0.3, 2.2],
	[1.0, -1.2, 2.6],
	[0.5, 1.4, 2.0],
];
const LEAVES_PER_BRANCH = 4;
const ACCENT_LEAVES = [0, 5, 10];
const LEAF_SPREAD = (65 * Math.PI) / 180;

/** Builds the tree graph: a root, a trunk, three branches and twelve leaves, plus cross links. */
export function buildTree(seed = 11): Tree {
	const rng = createRng(seed);
	const nodes: TreeNode[] = [
		{ x: 0, y: 0, z: 0.05, size: 0.6, level: 0, parent: null, accent: false },
		{ x: 0.05, y: 0.05, z: 1.35, size: 0.5, level: 1, parent: 0, accent: false },
		...BRANCHES.map(([x, y, z]): TreeNode => ({ x, y, z, size: 0.42, level: 2, parent: 1, accent: false })),
	];

	const leaves: number[] = [];
	BRANCHES.forEach((_, branch) => {
		const parent = nodes[2 + branch];
		for (let leaf = 0; leaf < LEAVES_PER_BRANCH; leaf++) {
			// Leaves fan outward from the trunk, evenly apart with a little jitter, so the crown never clumps.
			const outward = Math.atan2(parent.y, parent.x);
			const angle = outward + (leaf - (LEAVES_PER_BRANCH - 1) / 2 + (rng() - 0.5) * 0.4) * LEAF_SPREAD;
			const reach = 0.85 + rng() * 0.35;
			leaves.push(nodes.length);
			nodes.push({
				x: parent.x + reach * Math.cos(angle),
				y: parent.y + reach * Math.sin(angle),
				z: parent.z + 0.8 + rng() * 0.6,
				size: 0.3,
				level: 3,
				parent: 2 + branch,
				accent: ACCENT_LEAVES.includes(leaves.length - 1),
			});
		}
	});

	const edges: TreeEdge[] = nodes.flatMap((node, to) =>
		node.parent === null
			? []
			: [{ from: node.parent, to, step: (node.level - 1) as TreeLevel, pulse: rng() }],
	);

	for (const leaf of leaves) {
		const nearest = leaves
			.filter((other) => nodes[other].parent !== nodes[leaf].parent)
			.map((other) => ({ other, distance: distance(nodes[leaf], nodes[other]) }))
			.sort((a, b) => a.distance - b.distance)[0];
		if (nearest && leaf < nearest.other) {
			edges.push({ from: leaf, to: nearest.other, step: 3, pulse: null });
		}
	}

	return { nodes, edges };
}

/** Painter's order: nodes further back and lower are drawn first. */
export function paintOrder(nodes: readonly TreeNode[]): number[] {
	return nodes.map((_, index) => index).sort((a, b) => depth(nodes[a]) - depth(nodes[b]));
}

function depth(node: TreeNode): number {
	return node.x + node.y + node.z * 1.2;
}

function distance(a: TreeNode, b: TreeNode): number {
	return Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
}
