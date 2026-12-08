import { describe, expect, it } from "vitest";
import { boxFaces, createProjector } from "./iso";

describe("createProjector", () => {
	const project = createProjector(100, 100, 10);

	it("keeps the origin and lifts z straight up", () => {
		expect(project(0, 0)).toEqual([100, 100]);
		expect(project(0, 0, 2)).toEqual([100, 80]);
	});

	it("sends x down right and y down left", () => {
		expect(project(1, 0)).toEqual([108.7, 105]);
		expect(project(0, 1)).toEqual([91.3, 105]);
	});
});

describe("boxFaces", () => {
	it("returns three four-point faces", () => {
		const faces = boxFaces(createProjector(0, 0, 10), [0, 0, 0], [1, 1, 1]);
		for (const face of [faces.left, faces.right, faces.top]) {
			expect(face.split(" ")).toHaveLength(4);
		}
	});
});
