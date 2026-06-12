import type { PropsWithChildren, ReactElement } from "react";

import CSS from "./SectionHeading.module.css";

interface IProps extends PropsWithChildren {
	className?: string;
}

export default function SectionHeading(
	props: IProps,
): ReactElement<HTMLHeadingElement> {
	const { className, children }: IProps = props;

	return (
		<h1
			className={`m-0 p-0 text-danger ${CSS.heading} ${className ?? ""}`.trim()}
		>
			{children}
		</h1>
	);
}
