import type { ReactElement, PropsWithChildren } from "react";

import StepCardCSS from "./css/StepCard.module.css";

interface IProps {
    SVGValue: ReactElement;
    title: string;
}
export default function StepCard(props: PropsWithChildren<IProps>): ReactElement {
    const {SVGValue, title, children} = props;
	return (
		<div className="col-3 d-flex flex-column align-items-center gap-3">
			<svg
				className={StepCardCSS.icon}
				viewBox="0 0 16 16"
				xmlns="http://www.w3.org/2000/svg"
			>
                <g className={StepCardCSS.path_group}>
                    {SVGValue}
                </g>
			</svg>
			<div className="d-flex flex-column gap-1">
				<h2 className="fs-4 m-0 text-center">{title}</h2>
				<p className="w-fit text-center m-0">
					{children}
				</p>
			</div>
		</div>
	);
}
