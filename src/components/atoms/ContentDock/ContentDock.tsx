import { useEffect, type PropsWithChildren, type ReactElement } from "react";

import type IRoutedContent from "../../../interfaces/IRoutedContent";

interface IProps extends IRoutedContent, PropsWithChildren {
	sectionId: number;
	className?: string;
}
export default function ContentDock(props: IProps): ReactElement {
	const { sectionId, className, children }: IProps = props;
	useEffect(() => props.changeCurrentSection(sectionId), []);

	return (
		<main
			className={`d-flex flex-grow-1 py-4 px-5 d-flex justify-content-center ${className ?? ""}`.trim()}
		>
			{children}
		</main>
	);
}
