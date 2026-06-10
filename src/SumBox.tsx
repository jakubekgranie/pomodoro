import type { ReactElement } from "react";
import SumBoxCSS from "./css/SumBox.module.less";

interface IClassNames {
	general?: string;
	children?: string;
}
interface IProps {
	title: string;
	classNames?: IClassNames;
}
export default function SumBox(
	props: React.PropsWithChildren<IProps>,
): ReactElement<HTMLDivElement> {
	const { classNames } = props;

	return (
		<section
			className={`border border-2 border-danger rounded-2 px-0 bg-dark-subtle ${typeof classNames?.general === "string" ? classNames.general : ""}`}
		>
			<div
				className={`bg-danger px-3 py-2 me-5 ${SumBoxCSS["container--of-title"]}`}
			>
				<h2
					className={`fs-6 m-0 text-danger-subtle ${SumBoxCSS.title}`}
				>
					{props.title}
				</h2>
			</div>
			<div
				className={`pt-3 pb-4 d-flex ${typeof classNames?.children === "string" ? classNames.children : "px-4"} ${SumBoxCSS["container--of-children"]}`}
			>
				{props.children}
			</div>
		</section>
	);
}
