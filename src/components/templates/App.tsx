import { type ReactElement, useState } from "react";
import { BrowserRouter } from "react-router-dom";

import Nav from "../molecules/Nav";
import NavRoutes from "../molecules/NavRoutes";

import type { stateSet } from "../../types/stateSet";

import AppCSS from "../../css/App.module.css";

export default function App(): ReactElement<HTMLDivElement> {
	const [currentSection, changeCurrentSection]: stateSet<number> =
		useState(-1);

	return (
		<BrowserRouter>
			<div
				className={`${AppCSS.root} d-flex flex-column container-fluid p-0 bg-dark`}
			>
				<Nav currentSection={currentSection} />
				<NavRoutes changeCurrentSection={changeCurrentSection} />
			</div>
		</BrowserRouter>
	);
}
