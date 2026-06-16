import { type ReactElement } from "react";
import { Link } from "react-router-dom";

import logo from "../../../assets/tomato.png";
import CSS from "./Nav.module.css";

interface IProps {
	currentSection: number;
}
export default function Nav(props: IProps): ReactElement<HTMLDivElement> {
	interface IRoute {
		name: string;
		path: string;
	}
    
	return (
		<nav className="d-flex align-center justify-content-between px-5 py-3 bg-danger-subtle">
			<div className="border border-3 border-danger rounded-2 d-flex flex-row-reverse py-2 px-3 gap-2 align-items-center w-fit">
				<h3 className={`${CSS.heading} m-0 text-danger-emphasis fw-semibold fs-5`}>
					Pomodoro
				</h3>
				<img src={logo} className={CSS.logo} />
			</div>
			<div className="btn-group w-fit d-flex align-items-center">
				{(
					[
						{
							name: "Synopsis",
							path: "/",
						},
						{
							name: "Get Started",
							path: "/get-started",
						},
						{
							name: "Foreword",
							path: "/foreword",
						},
					] as IRoute[]
				).map((value, index) => (
					<Link
						key={index}
						className={`btn btn-outline-danger border-2 ${props.currentSection === index ? "fw-bolder" : "fw-normal"} ${CSS["button--kind-nav"]}`}
						to={value.path}
					>
						<p className="m-0">{value.name}</p>
					</Link>
				))}
			</div>
		</nav>
	);
}
