export type Point = readonly [number, number];

export type Projector = (x: number, y: number, z?: number) => Point;

const COS_30 = 0.866;

/** Axonometric projection: +x runs down right, +y down left, +z straight up. */
export function createProjector(originX: number, originY: number, scale: number): Projector {
	return (x, y, z = 0) => [
		round(originX + (x - y) * COS_30 * scale),
		round(originY + (x + y) * 0.5 * scale - z * scale),
	];
}

export type BoxFaces = { left: string; right: string; top: string };

/** The three visible faces of a box, as SVG `points` strings. */
export function boxFaces(
	project: Projector,
	[x0, y0, z0]: readonly [number, number, number],
	[dx, dy, dz]: readonly [number, number, number],
): BoxFaces {
	const x1 = x0 + dx;
	const y1 = y0 + dy;
	const z1 = z0 + dz;
	return {
		left: points([project(x0, y1, z1), project(x1, y1, z1), project(x1, y1, z0), project(x0, y1, z0)]),
		right: points([project(x1, y0, z1), project(x1, y1, z1), project(x1, y1, z0), project(x1, y0, z0)]),
		top: points([project(x0, y0, z1), project(x1, y0, z1), project(x1, y1, z1), project(x0, y1, z1)]),
	};
}

function points(list: readonly Point[]): string {
	return list.map(([x, y]) => `${x},${y}`).join(" ");
}

function round(value: number): number {
	return Math.round(value * 10) / 10;
}
