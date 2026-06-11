import type { ReactElement } from "react";

import SumBoxCSS from "../../css/SumBox.module.less";

interface IProps {
	title: string;
	generalContainerClasses?: string;
	childrenContainerClasses?: string;
}
export default function SumBox(
	props: React.PropsWithChildren<IProps>,
): ReactElement<HTMLDivElement> {
	const { children, generalContainerClasses, childrenContainerClasses } =
		props;

	return (
		<section
			className={`border border-2 border-danger rounded-2 px-0 bg-dark-subtle ${generalContainerClasses ?? ""}`.trim()}
		>
			<div
				className={`bg-danger px-3 py-2 me-5 ${SumBoxCSS["container--of-title"]}`.trim()}
			>
				<h2
					className={`fs-6 m-0 text-danger-subtle ${SumBoxCSS.title}`.trim()}
				>
					{props.title}
				</h2>
			</div>
			<div
				className={`d-flex py-4 ${childrenContainerClasses ?? ""} ${SumBoxCSS["container--of-children"]}`.trim()}
			>
				{children}
			</div>
		</section>
	);
}
