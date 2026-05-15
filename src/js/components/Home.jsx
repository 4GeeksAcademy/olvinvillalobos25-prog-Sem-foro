import React, { useState } from "react";

const Home = () => {
	const [color, setColor] = useState("red");
	const [purple, setPurple] = useState(false);

	function changeColor() {
		if (color == "red") {
			setColor("yellow");
		}
		else if (color == "yellow") {
			setColor("green");
		}
		else if (color == "green") {
			if (purple == true) {
				setColor("purple");
			}
			else {
				setColor("red");
			}
		}
		else if (color == "purple") {
			setColor("red");
		}
	}

	return (
		<div className="text-center">

			<h1 className="mt-4 text-white">Traffic Light</h1>

			<div className="stick"></div>

			<div className="traffic-box">

				<div
					onClick={() => setColor("red")}
					className={
						color == "red"
							? "light red glow"
							: "light red"
					}></div>

				<div
					onClick={() => setColor("yellow")}
					className={
						color == "yellow"
							? "light yellow glow"
							: "light yellow"
					}></div>

				<div
					onClick={() => setColor("green")}
					className={
						color == "green"
							? "light green glow"
							: "light green"
					}></div>

				{purple == true ? (
					<div
						onClick={() => setColor("purple")}
						className={
							color == "purple"
								? "light purple glow"
								: "light purple"
						}></div>
				) : null}

			</div>

			<button
				className="btn btn-primary m-2"
				onClick={changeColor}>
				Change Color
			</button>

			<button
				className="btn btn-secondary m-2"
				onClick={() => setPurple(true)}>
				Add Purple
			</button>

		</div>
	);
};

export default Home;