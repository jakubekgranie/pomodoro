import type { ReactElement } from "react";
import { Link } from "react-router-dom";

import logo from "../../../assets/tomato.png";
import CSS from "./Nav.module.css";

interface IProps {
	currentSection: number;
}
export default function Nav({
	currentSection,
}: IProps): ReactElement<HTMLDivElement> {
	interface IRoute {
		name: string;
		path: string;
	}

	const routes: readonly IRoute[] = Object.freeze([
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
	]);
	Object.freeze(routes);

	function NavLink({
		name,
		path,
		index,
		className,
	}: IRoute & { index: number; className: string }): ReactElement {
		return (
			<Link
				to={path}
				className={`${currentSection === index ? "fw-bolder" : "fw-normal"} ${CSS["button--kind-nav"]} ${className}`}
			>
				<p className="m-0">{name}</p>
			</Link>
		);
	}

	type linkElement = ReactElement<HTMLAnchorElement>;
	return (
		<nav className="d-flex flex-column row-gap-3 row-gap-sm-0 flex-sm-row align-items-center justify-content-between px-5 py-3 bg-danger-subtle">
			<div className="border border-3 border-danger rounded-2 d-flex flex-row-reverse py-2 px-3 gap-2 align-items-center w-fit">
				<h3
					className={`${CSS.heading} m-0 text-danger-emphasis fw-semibold fs-5`}
				>
					Pomodoro
				</h3>
				<img src={logo} className={CSS.logo} />
			</div>
			<div className="d-none d-md-flex btn-group w-fit align-items-center">
				{routes.map(
					({ name, path }: IRoute, index: number): linkElement => (
						<NavLink
							key={index}
							name={name}
							path={path}
							index={index}
							className="btn btn-outline-danger border-2"
						/>
					),
				)}
			</div>
			<div className="dropdown d-flex d-md-none bg-danger-subtle">
				<button
					className="btn btn-danger dropdown-toggle d-flex align-items-center justify-content-center"
					type="button"
					data-bs-toggle="dropdown"
					aria-expanded="false"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="16"
						height="16"
						fill="currentColor"
						className="bi bi-card-list"
						viewBox="0 0 16 16"
					>
						<path d="M14.5 3a.5.5 0 0 1 .5.5v9a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5zm-13-1A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 14.5 2z" />
						<path d="M5 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 5 8m0-2.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m0 5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m-1-5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0M4 8a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0m0 2.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0" />
					</svg>
				</button>
				<ul className="dropdown-menu bg-danger-subtle border-danger align-items-stretch">
					{routes.map(
						(
							{ name, path }: IRoute,
							index: number,
						): linkElement => (
							<li key={index} className="mx-auto">
								<NavLink
									name={name}
									path={path}
									index={index}
									className="dropdown-item bg-danger-subtle text-danger-emphasis"
								/>
							</li>
						),
					)}
				</ul>
			</div>
		</nav>
	);
}
