import { type ReactElement, useState } from "react";

import logo from "../src/assets/tomato.png";
import NavCSS from "../src/css/Nav.module.css";
import { Link } from "react-router-dom";

interface IRoute {
	name: string;
	path: string;
}
export default function Nav(): ReactElement<HTMLDivElement> {
	const buttons: IRoute[] = [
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
		],
		[currentSection, changeCurrentSection] = useState(0);

	return (
		<nav className="d-flex align-center justify-content-between px-5 py-3 bg-danger-subtle">
			<div
				className="border border-3 border-danger rounded-2 d-flex flex-row-reverse py-2 px-3 gap-2 align-items-center w-fit"
			>
				<h3 className="m-0 text-danger-emphasis fw-semibold fs-4">
					Pomodoro
				</h3>
				<img src={logo} className={NavCSS.logo} />
			</div>
			<div
				className="btn-group w-fit d-flex align-items-center"
			>
				{buttons.map((value, index) => (
					<Link
                        key={index}
						className={`btn btn-outline-danger border-2 ${currentSection === index ? "fw-bolder" : "fw-normal"} ${NavCSS["button--kind-nav"]}`}
						onClick={() => changeCurrentSection(index)}
						to={value.path}
					>
						<p className="m-0">{value.name}</p>
					</Link>
				))}
			</div>
		</nav>
	);
}
