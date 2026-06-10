import type { ReactElement } from "react";

import SumBox from "./SumBox";

import SynopsisCSS from "./css/Synopsis.module.css";
import ContentDock from "./ContentDock";

export default function Synopsis(): ReactElement {
	return (
		<ContentDock className="row align-items-center">
			<span className="d-flex align-items-center column-gap-3 w-fit text-danger">
				<h1 className={`m-0 p-0 w-fit ${SynopsisCSS.heading}`}>
					The Pomodoro Technique
				</h1>
				<h1 className="m-0">|</h1>
			</span>
			<SumBox
				title="What is Pomodoro?"
				classNames={{ general: "col-3", children: "flex-column px-4 gap-3" }}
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
