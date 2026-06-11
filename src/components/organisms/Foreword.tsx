import {
    useState,
    type ChangeEvent,
    type Dispatch,
    type ReactElement,
    type SetStateAction,
} from "react";

import ContentDock from "../atoms/ContentDock";
import SectionHeading from "../atoms/SectionHeading";
import SumBox from "../atoms/SumBox";

import type IRoutedContent from "../../interfaces/IRoutedContent";
import type { stateSet } from "../../types/stateSet";

import pomodoroClock from "../../assets/Il_pomodoro.jpg";
import ForewordCSS from "../../css/Foreword.module.less";

interface IInputProps<T> {
	title: string;
	type: string;
	state: T;
	changeState: Dispatch<SetStateAction<T>>;
}

const textStandard: string = `fw-bold ${ForewordCSS.text_descriptor}`;
function Input<T extends string | number>(props: IInputProps<T>): ReactElement {
	const { title, type, state, changeState } = props;

	return (
		<div className="input-group px-0">
			<span
				className={`input-group-text border-danger bg-danger ${textStandard}`}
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
	const [name, changeName]: stateSet<string> = useState(""),
		[surname, changeSurname]: stateSet<string> = useState(""),
		[age, changeAge]: stateSet<number> = useState(18),
		[amount, changeAmount]: stateSet<number> = useState(1);

	return (
		<ContentDock
			sectionId={2}
			changeCurrentSection={props.changeCurrentSection}
			className="row align-items-center flex-column row-gap-5"
		>
			<div className="w-fit">
				<SectionHeading>Get Your Pomodoro</SectionHeading>
				<div className="container-fluid px-0 bg-danger rounded-pill pt-1 mt-1" />
			</div>
			<div className="container-fluid row d-flex column-gap-4 justify-content-center">
				<SumBox
					title="PomoClock® (PLN 20)"
					generalContainerClasses="d-flex flex-column w-fit"
					childrenContainerClasses="justify-content-center align-items-stretch px-4 flex-grow-1"
				>
					<img
						className="rounded-2"
						src={pomodoroClock}
						alt="A Pomodoro clock."
					/>
				</SumBox>
				<SumBox
					title="PomodoroShop®"
					generalContainerClasses="col-3"
					childrenContainerClasses="px-4"
				>
					<form className="container-fluid d-flex flex-column row-gap-2 px-0">
						<Input
							title="Name"
							type="text"
							state={name}
							changeState={changeName}
						/>
						<Input
							title="Surname"
							type="text"
							state={surname}
							changeState={changeSurname}
						/>
						<Input
							title="Age"
							type="number"
							state={age}
							changeState={changeAge}
						/>
						<Input
							title="Amount"
							type="number"
							state={amount}
							changeState={changeAmount}
						/>
						<input
							readOnly={true}
							value={`Buy ${amount} Pomodoro${amount !== 1 ? "s" : ""}`}
							className={`mt-3 btn btn-danger ${textStandard}`}
						/>
					</form>
				</SumBox>
			</div>
		</ContentDock>
	);
}
