import type { PropsWithChildren, ReactElement } from "react";

import SectionHeadingCSS from "./css/SectionHeading.module.css";

interface IProps {
	className?: string;
}
export default function SectionHeading(
	props: PropsWithChildren<IProps>,
): ReactElement<HTMLHeadingElement> {
	const { className }: IProps = props;
	return (
		<h1
			className={`m-0 p-0 text-danger ${SectionHeadingCSS.heading} ${className ?? ""}`.trim()}
		>
			{props.children}
		</h1>
	);
}
