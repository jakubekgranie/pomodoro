import type { PropsWithChildren, ReactElement } from "react";

import CSS from "./SumBox.module.less";

interface IProps {
	title: string;
	generalContainerClasses?: string;
	childrenContainerClasses?: string;
}
export default function SumBox(
	props: PropsWithChildren<IProps>,
): ReactElement<HTMLDivElement> {
	const { children, generalContainerClasses, childrenContainerClasses } =
		props;

	return (
		<section
			className={`border border-2 border-danger rounded-2 px-0 bg-dark-subtle ${generalContainerClasses ?? ""}`.trim()}
		>
			<div
				className={`bg-danger px-3 py-2 me-5 ${CSS["container--of-title"]}`}
			>
				<h2
					className={`fs-6 m-0 text-danger-subtle ${CSS.title}`}
				>
					{props.title}
				</h2>
			</div>
			<div
				className={`d-flex ${childrenContainerClasses ?? ""} ${CSS["container--of-children"]}`}
			>
				{children}
			</div>
		</section>
	);
}
