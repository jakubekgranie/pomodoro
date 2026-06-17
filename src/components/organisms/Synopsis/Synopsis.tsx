import type { ReactElement } from "react";

import ContentDock from "../../atoms/ContentDock/";
import SectionHeading from "../../atoms/SectionHeading/";
import SumBox from "../../atoms/SumBox/SumBox";

import type IRoutedContent from "../../../interfaces/IRoutedContent";

export default function Synopsis(props: IRoutedContent): ReactElement {
	return (
		<ContentDock
			sectionId={0}
			changeCurrentSection={props.changeCurrentSection}
			className="flex-column align-items-start overflow-y-scroll row-gap-4 justify-content-sm-center align-items-lg-center row-gap-lg-5"
		>
			<SectionHeading className="w-fit d-flex flex-row">
				The Pomodoro Technique
			</SectionHeading>
			<SumBox
				title="What is Pomodoro?"
				childrenContainerClasses="flex-column px-4 pt-3 py-4 gap-3"
			>
				<p>
					The Pomodoro Technique is a time management method developed
					by <mark>Francesco Cirillo</mark> in the late 1980s. It uses
					a kitchen timer to break work into intervals, typically{" "}
					<mark>25 minutes</mark> in length, separated by short
					breaks.
				</p>
				<p>
					Each interval is known as a pomodoro, from the Italian word
					for tomato, after the tomato-shaped kitchen timer that
					Cirillo used while he was a university student.
				</p>
			</SumBox>
		</ContentDock>
	);
}
