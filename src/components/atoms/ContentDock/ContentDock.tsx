import { useEffect, type PropsWithChildren, type ReactElement } from "react";

import type IRoutedContent from "../../../interfaces/IRoutedContent";

type IProps = IRoutedContent & {
	sectionId: number;
	className?: string;
};
export default function ContentDock(
	props: PropsWithChildren<IProps>,
): ReactElement {
	useEffect(() => props.changeCurrentSection(props.sectionId), []);

	return (
		<main
			className={`d-flex flex-grow-1 py-4 px-5 d-flex justify-content-center ${props.className ?? ""}`}
		>
			{props.children}
		</main>
	);
}
