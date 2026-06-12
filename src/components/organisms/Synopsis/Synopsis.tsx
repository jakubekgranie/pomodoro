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
			className="row align-items-center column-gap-3"
		>
			<SectionHeading className="w-fit">
				The Pomodoro Technique |
			</SectionHeading>
			<SumBox
				title="What is Pomodoro?"
				generalContainerClasses="col-3"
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
