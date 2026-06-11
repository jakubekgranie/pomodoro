import { Routes, Route } from "react-router-dom";

import Synopsis from "./Synopsis";
import GetStarted from "./GetStarted";
import Foreword from "./Foreword";
import type IRoutedContent from "./interfaces/IRoutedContent";

export default function NavRoutes(props: IRoutedContent) {
	const { changeCurrentSection } = props;

	return (
		<Routes>
			<Route
				path="/"
				element={
					<Synopsis changeCurrentSection={changeCurrentSection} />
				}
			/>
			<Route
				path="/get-started"
				element={
					<GetStarted changeCurrentSection={changeCurrentSection} />
				}
			/>
			<Route
				path="/foreword"
				element={
					<Foreword changeCurrentSection={changeCurrentSection} />
				}
			/>
		</Routes>
	);
}
