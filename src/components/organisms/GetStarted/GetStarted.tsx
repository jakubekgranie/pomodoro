import type { PropsWithChildren, ReactElement } from "react";

import ContentDock from "../../atoms/ContentDock/";
import SumBox from "../../atoms/SumBox/SumBox";

import type IRoutedContent from "../../../interfaces/IRoutedContent";

import ArrowImage from "../../../assets/triple-arrow-vecteezy.webp";
import CSS from "./GetStarted.module.css";

export default function GetStarted({
	changeCurrentSection,
}: IRoutedContent): ReactElement<HTMLDivElement> {
	interface IStepCardProps {
		SVGValue: ReactElement;
		title: string;
	}
	function StepCard({
		SVGValue,
		title,
		children,
	}: PropsWithChildren<IStepCardProps>): ReactElement<HTMLDivElement> {
		return (
			<div className="col-md-3 d-flex flex-column align-items-center row-gap-3">
				<svg
					className={`ratio ratio-1x1 ${CSS.icon}`}
					viewBox="0 0 16 16"
					xmlns="http://www.w3.org/2000/svg"
				>
					<g className={CSS.path_group}>{SVGValue}</g>
				</svg>
				<div className="d-flex flex-column gap-2">
					<h2 className="fs-4 m-0 text-center">{title}</h2>
					<p className="w-fit text-center m-0">{children}</p>
				</div>
			</div>
		);
	}

	interface IArrowProps {
		withinContainer?: boolean;
		flipped?: boolean;
	}
	const arrowSpaceClasses: string = "d-none d-lg-flex mx-auto col-1";
	function Arrow({
		withinContainer,
		flipped,
	}: IArrowProps): ReactElement<HTMLImageElement> {
		return (
			<img
				className={`${flipped ? CSS["arrow--flipped-true"] : ""} ${withinContainer ? "container-fluid px-0" : arrowSpaceClasses}`}
				src={ArrowImage}
				alt="An arrow pointing to the next step."
			/>
		);
	}

	return (
		<ContentDock
			className="overflow-y-scroll"
			sectionId={1}
			changeCurrentSection={changeCurrentSection}
		>
			<SumBox
				title="Pomodoro 101"
				generalContainerClasses="d-flex flex-column row g-0"
				childrenContainerClasses="g-0 flex-grow-1 flex-column align-items-start justify-content-evenly p-5 row-gap-5 justify-content-sm-center row-gap-md-0 column-gap-md-3 row-md flex-md-row column-gap-lg-0 align-items-lg-center justify-content-lg-center"
			>
				<StepCard
					title="1.&nbsp;Planning"
					SVGValue={
						<path d="M11,1 C11.5523,1 12,1.44772 12,2 L12,3 L13,3 C14.1046,3 15,3.89543 15,5 L15,13 C15,14.1046 14.1046,15 13,15 L3,15 C1.89543,15 1,14.1046 1,13 L1,5 C1,3.89543 1.89543,3 3,3 L4,3 L4,2 C4,1.44772 4.44772,1 5,1 C5.55228,1 6,1.44772 6,2 L6,3 L10,3 L10,2 C10,1.44772 10.4477,1 11,1 Z M4,5 L3,5 L3,13 L13,13 L13,5 L12,5 C12,5.55228 11.5523,6 11,6 C10.4477,6 10,5.55228 10,5 L6,5 C6,5.55228 5.55228,6 5,6 C4.44772,6 4,5.55228 4,5 Z M9.12102,7.29289 C9.51154,6.90237 10.1447,6.90237 10.5352,7.29289 C10.9258,7.68342 10.9258,8.31658 10.5352,8.70711 L7.70711,11.5352 C7.31658,11.9258 6.68342,11.9258 6.29289,11.5352 L5.29289,10.5352 C4.90237,10.1447 4.90237,9.51154 5.29289,9.12102 C5.68342,8.73049 6.31658,8.73049 6.70711,9.12102 L7,9.41391 L9.12102,7.29289 Z" />
					}
				>
					Before starting the cycle, establish <mark>your goals</mark>{" "}
					for the session, and divide them for each Pomodoro.
				</StepCard>
				<Arrow />
				<StepCard
					title="2.&nbsp;Working"
					SVGValue={
						<>
							<path d="M5.982 5.257c-0.418 0.8 -0.839 1.613 -1.257 2.413a7.919 7.919 0 0 0 2.769 -1.499c0.405 0.304 0.686 0.725 1.029 1.091 0.343 0.356 0.8 0.686 1.319 0.712 0.026 -0.712 -0.167 -1.42 -0.532 -2.044 0.875 0.483 1.868 0.8 2.87 0.927 -0.075 -1.117 -0.761 -2.185 -1.789 -2.805 0.317 -0.483 0.457 -1.081 0.369 -1.639 -0.598 0.585 -1.319 1.055 -2.106 1.385 0.075 0.888 -0.101 1.525 -0.114 1.587a0.316 0.316 0 0 1 -0.395 0.216c-0.167 -0.052 -0.268 -0.216 -0.216 -0.395 0.013 -0.052 0.153 -0.585 0.088 -1.332 -0.062 -0.026 -1.727 -0.888 -2.501 -1.296 0.062 0.598 0.382 1.156 0.852 1.561 -0.431 0.281 -1.016 0.229 -1.535 0.304s-1.117 0.431 -1.016 0.901c0.705 0.235 1.505 0.209 2.165 -0.085" />
							<path d="M8.66 3.784C8.572 2.729 8.15 1.322 6.73 0.078c-0.127 -0.114 -0.33 -0.101 -0.444 0.026s-0.101 0.33 0.026 0.444c1.283 1.117 1.649 2.387 1.714 3.314 0.278 0.14 0.516 -0.059 0.633 -0.078m3.938 2.021c0.229 0.506 0.268 1.776 0.268 1.776s-1.868 -0.212 -2.462 -0.496c0.124 0.513 0.039 1.535 0.039 1.535 -1.855 0.14 -2.593 -1.244 -2.998 -1.613 -0.741 0.562 -1.842 1.136 -3.974 1.714l1.345 -2.589h-0.016c-0.565 0.052 -1.447 -0.291 -1.447 -0.291 -1.46 1.068 -2.387 2.616 -2.387 4.356 0 3.213 3.148 5.803 7.034 5.803s7.034 -2.589 7.034 -5.803c0 -1.754 -0.94 -3.327 -2.436 -4.392" />
						</>
					}
				>
					For the next <mark>25 minutes</mark>{" "}
					<span>(one Pomodoro)</span>, focus solely on the task at
					hand. Pomodoros are indivisible.
				</StepCard>
				<div className={`flex-column row-gap-3 ${arrowSpaceClasses}`}>
					<Arrow withinContainer={true} />
					<Arrow withinContainer={true} flipped={true} />
				</div>
				<StepCard
					title="3.&nbsp;Resting"
					SVGValue={
						<>
							<path d="M7.333 4V5.333a4 4 0 1 0 3.997 4.149L11.333 9.333h1.333a5.333 5.333 0 0 1 -10.667 0c0 -2.891 2.387 -5.333 5.333 -5.333m6.667 -2.667V2.667L10.448 6.667H14V8h-5.333v-1.333L12.216 2.667H8.667V1.333z" />
						</>
					}
				>
					Take a <mark>5-minute</mark> break and note a point. If you
					have 4 points, clear them and spend 15-25 minutes instead.
					Then, go to <mark>step 2</mark>.
				</StepCard>
			</SumBox>
		</ContentDock>
	);
}
