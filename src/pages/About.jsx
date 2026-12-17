import NavBar from "../components/NavBar/NavBar";
import Footer from "../components/Footer/Footer";
import { Download } from "../components/Product";

export default function About() {
	return <>
		<NavBar />
		<main id="main">
			<header className="hero"><h1>About InvoiceWays</h1></header>
			<div className="legal">
				<p>Lux IT Solutions LLC makes InvoiceWays for contractors, independent tradespeople and small businesses that send quotes and bills from the field.</p>
				<h2>From a job site to the office</h2>
				<p>A job can start with a price discussed in a driveway and end weeks later with a final payment. InvoiceWays keeps customer details, estimates, invoices and balances together so you can pick up where you left off.</p>
				<p>Explore the <a href="/features">mobile app features</a> or <a href="/pricing">see what’s included for free</a>.</p>
				<h2>Contact support</h2>
				<p>For help with your account or questions about InvoiceWays, email <a href="mailto:contact@lux-it-solutions.com">contact@lux-it-solutions.com</a>.</p>
			</div>
			<Download />
		</main>
		<Footer />
	</>;
}
