import { useEffect, type PropsWithChildren, type ReactElement } from "react";

import type IRoutedContent from "../../../interfaces/IRoutedContent";

import CSS from "./ContentDock.module.css"

interface IProps extends IRoutedContent, PropsWithChildren {
	sectionId: number;
	className?: string;
}
export default function ContentDock(props: IProps): ReactElement {
	const { sectionId, className, children }: IProps = props;
	useEffect(() => props.changeCurrentSection(sectionId), []);

	return (
		<main
			className={`${CSS.dock} d-flex flex-grow-1 py-4 px-5 justify-content-around ${className ?? ""}`.trim()}
		>
			{children}
		</main>
	);
}
