import { describe, expect, it } from "vitest";
import { buildTree, paintOrder } from "./tree";

describe("buildTree", () => {
	it("builds a root, a trunk, three branches and twelve leaves", () => {
		const { nodes } = buildTree();
		expect(nodes.map((node) => node.level).join("")).toBe("01222333333333333");
		expect(nodes.filter((node) => node.accent)).toHaveLength(3);
	});

	it("links every node to its parent and adds cross links in the crown", () => {
		const { nodes, edges } = buildTree();
		const parentEdges = edges.filter((edge) => nodes[edge.to].parent === edge.from);
		const crossLinks = edges.filter((edge) => nodes[edge.to].parent !== edge.from);
		expect(parentEdges).toHaveLength(nodes.length - 1);
		expect(crossLinks.length).toBeGreaterThan(0);
		for (const link of crossLinks) {
			expect(nodes[link.from].parent).not.toBe(nodes[link.to].parent);
			expect(link.pulse).toBeNull();
		}
	});

	it("gives the same tree for the same seed and a different crown for another", () => {
		expect(buildTree(5)).toEqual(buildTree(5));
		expect(buildTree(5).nodes).not.toEqual(buildTree(6).nodes);
	});
});

describe("paintOrder", () => {
	it("draws the root before the crown", () => {
		const { nodes } = buildTree();
		const order = paintOrder(nodes);
		expect(order[0]).toBe(0);
		expect(nodes[order[order.length - 1]].level).toBe(3);
	});
});
