import {
	useRef,
	useState,
	type ChangeEvent,
	type Dispatch,
	type FocusEvent,
	type ReactElement,
	type RefObject,
	type SetStateAction,
} from "react";

import ContentDock from "../../atoms/ContentDock/";
import SectionHeading from "../../atoms/SectionHeading/";
import SumBox from "../../atoms/SumBox/SumBox";

import type IRoutedContent from "../../../interfaces/IRoutedContent";
import type { stateSet } from "../../../types/stateSet";

import CSS from "./Foreword.module.css";

type booleanRef = RefObject<boolean>;
interface IValidityCheckProp {
	validity?: RefObject<boolean>;
}
interface IBaseInputProps<T> extends IValidityCheckProp {
	title: string;
	maxLength: number;
	state: T;
	changeState: Dispatch<SetStateAction<T>>;
}

interface IInputProps<T> extends IBaseInputProps<T> {
	type: string;
	onChange: (e: ChangeEvent<HTMLInputElement>) => void;
	onBlurValidator: (value: string) => boolean;
}

type InputComponent = ReactElement<HTMLInputElement>;
type supportedInputTypes = string | number;

const textStandard: string = `fw-bold ${CSS.text_descriptor}`;

function Input<T extends supportedInputTypes>({
	title,
	type,
	maxLength,
	state,
	changeState,
	onChange,
	validity,
	onBlurValidator,
}: IInputProps<T>): InputComponent {
	let lastProperValue: RefObject<string> = useRef(state.toString());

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
				maxLength={maxLength}
				onChange={onChange}
				onBlur={({
					currentTarget: { value },
				}: FocusEvent<HTMLInputElement>) => {
					const isValid: boolean = onBlurValidator(value);
					validity!.current = isValid;

					if (isValid) lastProperValue.current = value;
					else
						changeState(
							(type === "number"
								? Number.parseInt(lastProperValue.current)
								: lastProperValue.current.toString()) as T,
						);
				}}
				className="form-control border-danger bg-danger-subtle text-danger"
			/>
		</div>
	);
}

interface ITextInputProps extends IBaseInputProps<string> {
	validationRegex: RegExp;
}

function TextInput({
	title,
	maxLength,
	state,
	changeState,
	validity,
	validationRegex,
}: ITextInputProps): InputComponent {
	return (
		<Input
			title={title}
			type="text"
			maxLength={maxLength}
			state={state}
			changeState={changeState}
			onChange={({ currentTarget: { value } }) =>
				changeState(value.trim().replace(/[^A-Za-z]/g, ""))
			}
			validity={validity!}
			onBlurValidator={(value: string) => validationRegex.test(value)}
		></Input>
	);
}

interface IIntegerInputProps extends IBaseInputProps<number> {
	rangeStart: number;
	rangeEnd: number;
}
function IntegerInput({
	title,
	maxLength,
	state,
	changeState,
	validity,
	rangeStart,
	rangeEnd,
}: IIntegerInputProps): InputComponent {
	const isNumber: RegExp = /^\d+$/;

	return (
		<Input
			title={title}
			type="number"
			maxLength={maxLength}
			state={state}
			changeState={changeState}
			onChange={({ currentTarget: { value } }) => {
				value = value.trim();
				if (value.length < 5 && /^\d+$/.test(value.trim()))
					changeState(Number.parseInt(value));
			}}
			validity={validity!}
			onBlurValidator={(value) => {
				if (isNumber.test(value)) {
					const numericalValue: number = Number.parseInt(value);
					return (
						numericalValue >= rangeStart &&
						numericalValue < rangeEnd
					);
				} else return false;
			}}
		/>
	);
}

export default function Foreword({
	changeCurrentSection,
}: IRoutedContent): ReactElement {
	const [name, changeName]: stateSet<string> = useState(""),
		[surname, changeSurname]: stateSet<string> = useState(""),
		[age, changeAge]: stateSet<number> = useState(18),
		[amount, changeAmount]: stateSet<number> = useState(1),
		alertBox: RefObject<null> = useRef(null),
		alerts: {
			combinedName: string;
			age: number;
			amount: number;
		}[] = [],
		inputs: {
			text: Set<ITextInputProps>;
			integer: Set<IIntegerInputProps>;
		} = {
			text: new Set([
				{
					title: "Name",
					maxLength: 14,
					state: name,
					changeState: changeName,
					validationRegex: /^[A-Z][a-z]{1,12}$/,
				},
				{
					title: "Surname",
					maxLength: 20,
					state: surname,
					changeState: changeSurname,
					validationRegex: /^[A-Z][a-z]{1,24}$/,
				},
			]),
			integer: new Set([
				{
					title: "Age",
					maxLength: 3,
					state: age,
					changeState: changeAge,
					rangeStart: 18,
					rangeEnd: 121,
				},
				{
					title: "Amount",
					maxLength: 4,
					state: amount,
					changeState: changeAmount,
					rangeStart: 1,
					rangeEnd: 100,
				},
			]),
		};
	const inputValidityTable: booleanRef[] = [];

	type validityInterface = IValidityCheckProp;
	type validitySet = Set<validityInterface>;
	[...(inputs.text as validitySet)]
		.concat([...(inputs.integer as validitySet)])
		.forEach((component: validityInterface) => {
			const validity: booleanRef = useRef(false);

			component.validity = validity;
			inputValidityTable.push(validity);
		});

	Object.freeze(inputs);
	Object.freeze(inputValidityTable);

	return (
		<ContentDock
			sectionId={2}
			changeCurrentSection={changeCurrentSection}
			className="row align-items-center flex-column row-gap-5 position-relative"
		>
			<div className="w-fit">
				<SectionHeading>Get Your Pomodoro</SectionHeading>
				<div className="container-fluid px-0 bg-danger rounded-pill pt-1 mt-1" />
			</div>
			<div className="container-fluid row d-flex column-gap-5 justify-content-center align-items-center">
				<div className="card col-3 px-0 border-danger border-2">
					<div className={`card-img-top ${CSS.image_background}`} />
					<div className="card-body bg-dark-subtle py-4">
						<h5 className="card-title">PomoClock®</h5>
						<p className="card-text">
							Our official time tracking device, tuned to
							perfection for Your time management needs.
						</p>
					</div>
				</div>
				<SumBox
					title="PomodoroShop®"
					generalContainerClasses="col-3"
					childrenContainerClasses="p-4"
				>
					<form className="container-fluid d-flex flex-column row-gap-2 px-0">
						{[...inputs.text].map(
							(
								{
									title,
									maxLength,
									state,
									changeState,
									validationRegex,
								}: ITextInputProps,
								index: number,
							): InputComponent => (
								<TextInput
									title={title}
									maxLength={maxLength}
									state={state}
									changeState={changeState}
									validationRegex={validationRegex}
									key={index}
								/>
							),
						)}
						{[...inputs.integer].map(
							(
								{
									title,
									maxLength,
									state,
									changeState,
									rangeStart,
									rangeEnd,
								}: IIntegerInputProps,
								index: number,
							) => (
								<IntegerInput
									title={title}
									maxLength={maxLength}
									state={state}
									changeState={changeState}
									rangeStart={rangeStart}
									rangeEnd={rangeEnd}
									key={index}
								/>
							),
						)}
						<input
							readOnly={true}
							value={`Buy ${amount} PomoClock${amount !== 1 ? "s" : ""} ($${amount * 5})`}
							className={`mt-3 btn btn-danger ${textStandard}`}
							disabled={
								name.trim() !== "" && surname.trim() !== ""
									? false
									: true
							}
							onClick={(): void => {
								const parsedName: string = name.trim(),
									parsedSurname: string = surname.trim();
								if (parsedName !== "" && parsedSurname !== "")
									alerts.push({
										combinedName: `${parsedName} ${parsedSurname}`,
										age,
										amount,
									});
							}}
						/>
					</form>
				</SumBox>
			</div>
			<div
				ref={alertBox}
				className="col-3 mb-0 me-2 position-absolute z-1 bottom-0 end-0 d-flex flex-column"
			></div>
		</ContentDock>
	);
}
