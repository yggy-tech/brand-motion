import type { CSSProperties } from "react";

export type BrandPathSpinnerProps = {
	/** Width and height. A number is CSS pixels. Defaults to 24. */
	size?: number | string;
	/** Accessible name. Pass an empty string when a visible label sits next to it. */
	label?: string;
	className?: string;
	style?: CSSProperties;
};

const TILE = "M11 6.25 20.5 11 11 15.75 1.5 11Z";

/** Loading mark: a pulse that runs around one axonometric tile. */
export function BrandPathSpinner({ size = 24, label = "Loading", className, style }: BrandPathSpinnerProps) {
	const decorative = label === "";
	return (
		<svg
			className={["brand-path-spinner", className].filter(Boolean).join(" ")}
			style={style}
			width={size}
			height={size}
			viewBox="0 0 22 22"
			fill="none"
			role={decorative ? undefined : "status"}
			aria-label={decorative ? undefined : label}
			aria-hidden={decorative ? "true" : undefined}
		>
			<path d={TILE} className="brand-path-spinner__track" />
			<path d={TILE} pathLength={1} className="brand-path-spinner__pulse" />
		</svg>
	);
}
