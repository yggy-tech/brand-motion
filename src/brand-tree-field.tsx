import { type CSSProperties, useMemo } from "react";
import { boxFaces, createProjector, type Projector } from "./iso";
import { buildTree, paintOrder, type TreeNode } from "./tree";

export type BrandTreeFieldProps = {
	/** Seed for the crown layout. The same seed always gives the same tree. */
	seed?: number;
	/** Pace of the growth loop. `1` is the default, `0` shows the grown tree without motion. */
	speed?: number;
	className?: string;
	style?: CSSProperties;
};

const WIDTH = 544;
const HEIGHT = 560;
const CYCLE_SECONDS = 13;
const PULSE_SECONDS = 3;

/**
 * Background scene for large brand surfaces: a graph that grows as a tree,
 * links its crown and then carries pulses from the root upward.
 * Fills its parent. Decorative, so it is hidden from assistive technology.
 */
export function BrandTreeField({ seed, speed = 1, className, style }: BrandTreeFieldProps) {
	const tree = useMemo(() => buildTree(seed), [seed]);
	const project = useMemo(() => createProjector(WIDTH / 2, 455, 56), []);
	const still = speed <= 0;
	const pace = still ? 1 : speed;

	return (
		<svg
			className={["brand-tree", still ? "brand-tree--still" : "", className].filter(Boolean).join(" ")}
			style={
				{
					"--brand-motion-cycle": `${CYCLE_SECONDS / pace}s`,
					"--brand-motion-pulse": `${PULSE_SECONDS / pace}s`,
					...style,
				} as CSSProperties
			}
			viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
			preserveAspectRatio="xMidYMid meet"
			aria-hidden="true"
		>
			<Box project={project} origin={[-1.2, -1.2, 0]} size={[3, 3, 0.05]} className="brand-tree__ground" />
			{tree.edges.map((edge) => {
				const [x1, y1] = centre(project, tree.nodes[edge.from]);
				const [x2, y2] = centre(project, tree.nodes[edge.to]);
				const line = { x1, y1, x2, y2, pathLength: 1 };
				return (
					<g key={`${edge.from}-${edge.to}`} className={`brand-tree__link brand-tree__link--${edge.step}`}>
						<line {...line} className="brand-tree__edge" />
						{edge.pulse === null ? null : (
							<line
								{...line}
								className="brand-tree__pulse"
								style={{ animationDelay: `${(-edge.pulse * PULSE_SECONDS) / pace}s` }}
							/>
						)}
					</g>
				);
			})}
			{paintOrder(tree.nodes).map((index) => {
				const node = tree.nodes[index];
				return (
					<g key={index} className={`brand-tree__node brand-tree__node--${node.level}`}>
						<Box
							project={project}
							origin={[node.x, node.y, node.z]}
							size={[node.size, node.size, node.size]}
							className={node.accent ? "brand-tree__box--accent" : undefined}
						/>
					</g>
				);
			})}
		</svg>
	);
}

function Box({
	project,
	origin,
	size,
	className,
}: {
	project: Projector;
	origin: readonly [number, number, number];
	size: readonly [number, number, number];
	className?: string;
}) {
	const faces = boxFaces(project, origin, size);
	return (
		<g className={["brand-tree__box", className].filter(Boolean).join(" ")}>
			<polygon points={faces.left} className="brand-tree__face" />
			<polygon points={faces.right} className="brand-tree__face brand-tree__face--shade" />
			<polygon points={faces.top} className="brand-tree__face brand-tree__face--top" />
		</g>
	);
}

function centre(project: Projector, node: TreeNode) {
	const half = node.size / 2;
	return project(node.x + half, node.y + half, node.z + half);
}
