import type { ReactElement } from "react";
import SumBoxCSS from "./css/SumBox.module.less";

interface IProps {
	title: string;
}
export default function SumBox(props: React.PropsWithChildren<IProps>): ReactElement<HTMLDivElement> {
	return (
		<section className="col-3 border border-2 border-danger rounded-2 px-0 bg-dark-subtle">
			<div className={`bg-danger px-3 py-2 me-5 ${SumBoxCSS["container--of-title"]}`}>
				<h2
					className={`fs-6 m-0 text-danger-subtle ${SumBoxCSS.title}`}
				>
					{props.title}
				</h2>
			</div>
            <div className={`px-4 pt-3 pb-4 gap-3 d-flex flex-column ${SumBoxCSS["container--of-children"]}`}>
                {props.children}
            </div>
		</section>
	);
}
