import React from "react";
import ReactDOM from "react-dom/client";
import "../styles.css";
import { HelmetProvider } from "react-helmet-async";
import Terms from "./pages/Terms";

ReactDOM.createRoot(document.getElementById("root")).render(
	<HelmetProvider>
		<Terms />
	</HelmetProvider>,
);
