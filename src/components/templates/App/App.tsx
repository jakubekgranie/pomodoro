import { type ReactElement, useState } from "react";
import { BrowserRouter } from "react-router-dom";

import Nav from "../../molecules/Nav/";
import NavRoutes from "../../molecules/NavRoutes/";

import type { stateSet } from "../../../types/stateSet";

import CSS from "./App.module.css";

export default function App(): ReactElement<HTMLDivElement> {
	const [currentSection, changeCurrentSection]: stateSet<number> =
		useState(-1);

	return (
		<BrowserRouter>
			<div
				className={`${CSS.root} d-flex flex-column container-fluid p-0 bg-dark`}
			>
				<Nav currentSection={currentSection} />
				<NavRoutes changeCurrentSection={changeCurrentSection} />
			</div>
		</BrowserRouter>
	);
}
