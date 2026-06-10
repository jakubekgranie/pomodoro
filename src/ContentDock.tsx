import type { PropsWithChildren, ReactElement } from "react";

interface IProps {
	className?: string;
}
export default function ContentDock(
	props: PropsWithChildren<IProps>,
): ReactElement {
	return (
		<main
			className={`d-flex column-gap-3 flex-grow-1 py-4 px-5 d-flex justify-content-center ${typeof props.className === "string" ? props.className : ""}`}
		>
			{props.children}
		</main>
	);
}
