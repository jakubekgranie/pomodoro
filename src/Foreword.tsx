import {
	useState,
	type ReactElement,
	type Dispatch,
	type SetStateAction,
    type ChangeEvent,
} from "react";

import ContentDock from "./ContentDock";

import type IRoutedContent from "./IRoutedContent";
import SectionHeading from "./SectionHeading";
import SumBox from "./SumBox";

import ForewordCSS from "./css/Foreword.module.less";

interface IInputProps<T> {
	title: string;
	type: string;
	stateSet: [T, Dispatch<SetStateAction<T>>];
}

function Input<T extends string | number>(props: IInputProps<T>): ReactElement {
	const {
		title,
		type,
		stateSet: [state, changeState],
	} = props;

	return (
		<div className="input-group">
			<span
				className={`input-group-text bg-danger fw-bold border-danger ${ForewordCSS.text_descriptor}`}
			>
				{title}
			</span>
			<input
				type={type}
				value={state}
				onChange={(e: ChangeEvent<HTMLInputElement>) =>
					changeState(
						(type === "number"
							? Number.parseInt(e.currentTarget.value)
							: e.currentTarget.value) as T,
					)
				}
				className={`form-control border-danger bg-danger-subtle text-danger ${ForewordCSS.input}`}
			/>
		</div>
	);
}

export default function Foreword(props: IRoutedContent): ReactElement {
	const name = useState(""),
		surname = useState(""),
		age = useState(18);
	return (
		<ContentDock
			sectionId={2}
			changeCurrentSection={props.changeCurrentSection}
			className="align-items-center flex-column row-gap-5"
		>
			<SectionHeading>Get Your Pomodoro</SectionHeading>
			<SumBox title="PomodoroShop®">
				<form className="d-flex flex-column row-gap-2">
					<Input title="Name" type="text" stateSet={name} />
					<Input title="Surname" type="text" stateSet={surname} />
					<Input title="Age" type="number" stateSet={age} />
				</form>
			</SumBox>
		</ContentDock>
	);
}
