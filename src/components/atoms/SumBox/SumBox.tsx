import type { PropsWithChildren, ReactElement } from "react";

import CSS from "./SumBox.module.less";

interface IProps {
	title: string;
	generalContainerClasses?: string;
	childrenContainerClasses?: string;
}
export default function SumBox(
	{ children, title, generalContainerClasses, childrenContainerClasses }: PropsWithChildren<IProps>,
): ReactElement<HTMLDivElement> {
	return (
		<section
			className={`${CSS["height--content-fit"]} border border-2 border-danger rounded-2 px-0 bg-dark-subtle ${generalContainerClasses ?? ""}`.trim()}
		>
			<div
				className={`bg-danger px-3 py-2 me-5 ${CSS["container--of-title"]}`}
			>
				<h2
					className={`fs-6 m-0 text-danger-subtle ${CSS.title}`}
				>
					{title}
				</h2>
			</div>
			<div
				className={`d-flex ${CSS["container--of-children"]} ${childrenContainerClasses ?? ""}`.trim()}
			>
				{children}
			</div>
		</section>
	);
}
