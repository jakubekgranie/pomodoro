import type { ReactElement } from "react";
import { BrowserRouter } from "react-router-dom";

import AppCSS from "./css/App.module.css";

import Nav from "./Nav";
import NavRoutes from "./NavRoutes";

export default function App(): ReactElement<HTMLDivElement> {
	return (
		<BrowserRouter>
			<div
				className={`${AppCSS.root} d-flex flex-column container-fluid p-0 bg-dark`}
			>
				<Nav />
				<main className="row d-flex align-items-center column-gap-3 flex-grow-1 py-4 px-5 d-flex justify-content-center">
                    <NavRoutes/>
				</main>
			</div>
		</BrowserRouter>
	);
}
