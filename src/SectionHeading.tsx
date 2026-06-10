import type { PropsWithChildren, ReactElement } from "react";

import SectionHeadingCSS from "./css/SectionHeading.module.css";

export default function SectionHeading(props: PropsWithChildren): ReactElement {
	return (
		<span className="d-flex align-items-center column-gap-3 w-fit text-danger">
			<h1 className={`m-0 p-0 w-fit ${SectionHeadingCSS.heading}`}>
				{props.children}
			</h1>
		</span>
	);
}
