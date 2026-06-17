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

import CSS from "./Foreword.module.less";

type stateModifier<T> = Dispatch<SetStateAction<T>>;

interface IValidityCheckProp {
	changeValidity?: stateModifier<boolean>;
}
interface IBaseInputProps<T> extends IValidityCheckProp {
	title: string;
	maxLength: number;
	state: T;
	changeState: stateModifier<T>;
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
	changeValidity,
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
					changeValidity!(isValid);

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
	changeValidity,
	validationRegex,
}: ITextInputProps): InputComponent {
	return (
		<Input
			title={title}
			type="text"
			maxLength={maxLength}
			state={state}
			changeState={changeState}
			changeValidity={changeValidity}
			onChange={({ currentTarget: { value } }) =>
				changeState(value.trim().replace(/[^A-Za-z]/g, ""))
			}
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
	changeValidity,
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
			changeValidity={changeValidity}
			onChange={({ currentTarget: { value } }) => {
				value = value.trim();
				if (value.length < 5 && /^\d+$/.test(value.trim()))
					changeState(Number.parseInt(value));
			}}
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
		[amount, changeAmount]: stateSet<number> = useState(1);

	interface ISuccessAlert {
		combinedName: string;
		age: number;
		amount: number;
	}
	const [alerts, modifyAlertList]: [
		ISuccessAlert[],
		stateModifier<ISuccessAlert[]>,
	] = useState<ISuccessAlert[]>([]);

	interface IInitialValidityStatus {
		isValid: boolean;
	}

	interface IIntegerInputKit
		extends IInitialValidityStatus, IIntegerInputProps {}

	interface ITextInputKit extends IInitialValidityStatus, ITextInputProps {}

	interface IInputSetupKit
		extends IInitialValidityStatus, IValidityCheckProp {}

	const inputs: {
			text: ITextInputKit[];
			integer: IIntegerInputKit[];
		} = {
			text: [
				{
					title: "Name",
					maxLength: 14,
					state: name,
					changeState: changeName,
					validationRegex: /^[A-Z][a-z]{1,12}$/,
					isValid: false,
				},
				{
					title: "Surname",
					maxLength: 20,
					state: surname,
					changeState: changeSurname,
					validationRegex: /^[A-Z][a-z]{1,24}$/,
					isValid: false,
				},
			],
			integer: [
				{
					title: "Age",
					maxLength: 3,
					state: age,
					changeState: changeAge,
					rangeStart: 18,
					rangeEnd: 121,
					isValid: true,
				},
				{
					title: "Amount",
					maxLength: 4,
					state: amount,
					changeState: changeAmount,
					rangeStart: 1,
					rangeEnd: 100,
					isValid: true,
				},
			],
		},
		inputValidityTable: boolean[] = [];

	[...inputs.text, ...inputs.integer].forEach((component: IInputSetupKit) => {
		const [validity, changeValidity]: stateSet<boolean> = useState(
			component.isValid,
		);

		component.changeValidity = changeValidity;
		inputValidityTable.push(validity);
	});

	const sharedColumnStyling: string = "col-11 col-sm-8";
	return (
		<ContentDock
			sectionId={2}
			changeCurrentSection={changeCurrentSection}
			className="row flex-nowrap overflow-y-scroll justify-content-start align-items-center flex-column row-gap-4 row-gap-sm-5 position-relative"
		>
			<div className="w-fit text-start text-sm-center g-0">
				<SectionHeading>Get Your Pomodoro</SectionHeading>
				<div className="container-fluid g-0 bg-danger rounded-pill pt-1 mt-1" />
			</div>
			<div className="row container-fluid g-0 d-flex flex-column row-gap-4 justify-content-center align-items-center flex-md-row row-gap-lg-0 column-gap-md-3 column-gap-lg-5">
				<div
					className={`card ${sharedColumnStyling} col-md-4 g-0 border-danger border-2`}
				>
					<div className={`card-img-top ${CSS.image_background}`} />
					<div className="card-body bg-dark-subtle py-3 py-md-4">
						<h5 className="card-title">PomoClock®</h5>
						<p className="card-text">
							Our official time tracking device, tuned to
							perfection for Your time management needs.
						</p>
					</div>
				</div>
				<SumBox
					title="PomodoroShop®"
					generalContainerClasses={`${sharedColumnStyling} col-md-5 col-lg-5`}
					childrenContainerClasses="p-4 flex-column flex-md-row"
				>
					<form className="container-fluid d-flex flex-column row-gap-2 px-0">
						{[...inputs.text].map(
							(
								{
									title,
									maxLength,
									state,
									changeState,
									changeValidity,
									validationRegex,
								}: ITextInputProps,
								index: number,
							): InputComponent => (
								<TextInput
									title={title}
									maxLength={maxLength}
									state={state}
									changeState={changeState}
									changeValidity={changeValidity}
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
									changeValidity,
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
									changeValidity={changeValidity}
									rangeStart={rangeStart}
									rangeEnd={rangeEnd}
									key={index}
								/>
							),
						)}
						<input
							readOnly={true}
							value={`Buy ${amount} PomoClock${amount !== 1 ? "s" : ""} ($${amount * 5})`}
							className={`mt-3 btn btn-danger text-truncate ${textStandard}`}
							disabled={inputValidityTable.includes(false)}
							onClick={(): void => {
								const parsedName: string = name.trim(),
									parsedSurname: string = surname.trim();
								if (parsedName !== "" && parsedSurname !== "")
									modifyAlertList(
										(oldList: ISuccessAlert[]) => [
											...oldList,
											{
												combinedName: `${parsedName} ${parsedSurname}`,
												age,
												amount,
											},
										],
									);
							}}
						/>
					</form>
				</SumBox>
			</div>
			<div className="col-8 col-lg-3 mb-0 me-2 position-fixed z-1 bottom-0 end-0 d-flex flex-column row-gap-2 mb-3">
				{alerts
					.filter(
						(_alert: ISuccessAlert, index: number) =>
							index - alerts.length >= -3,
					)
					.map(
						(
							{ combinedName, age, amount }: ISuccessAlert,
							index: number,
						) => (
							<div
								className={`${CSS["success_alert"]} alert alert-success m-0 d-flex align-items-center column-gap-3`}
								key={index}
							>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="16"
									height="16"
									fill="currentColor"
									className="bi bi-check-circle-fill"
									viewBox="0 0 16 16"
									aria-label="A success icon."
								>
									<path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
								</svg>
								<p
									className={`m-0 ${CSS["success_alert--component-paragraph"]}`}
								>
									<span className="fw-semibold">
										{combinedName}
									</span>{" "}
									({age}) has just bought{" "}
									<span className="fw-semibold">
										{amount}
									</span>{" "}
									Pomodoro{amount !== 1 ? "s" : ""}!
								</p>
								<button
									className="button btn-close"
									aria-label="Close"
									onClick={(): void =>
										modifyAlertList(
											(alerts: ISuccessAlert[]) =>
												alerts.toSpliced(index, 1),
										)
									}
								/>
							</div>
						),
					)}
			</div>
		</ContentDock>
	);
}
