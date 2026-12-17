import NavBar from "../../components/NavBar/NavBar";
import Footer from "../../components/Footer/Footer";
import { Download, Start } from "../../components/Product";
import styles from "./Pricing.module.css";

export default function Pricing() {
	return <>
		<NavBar />
		<main id="main">
			<header className="hero"><div className="hero-content">
				<p className="kicker">InvoiceWays pricing</p>
				<h1>Start free. Upgrade when you need more.</h1>
				<p>Your first 10 invoices and 10 estimates are free. After that, you’ll need a subscription to create more.</p>
			</div></header>
			<div className={`wrap block ${styles.plans}`}>
				<section>
					<h2>Free</h2>
					<p><strong>$0</strong></p>
					<p>Create up to 10 invoices and 10 estimates. The limits are separate, so using all 10 invoices won’t affect your remaining estimates. No credit card required.</p>
					<Start />
				</section>
				<section>
					<h2>Subscription</h2>
					<p><strong>$6.99</strong> / month</p>
					<p>Subscribe to create more than 10 invoices or more than 10 estimates. Start and manage your subscription through the App Store or Google Play.</p>
					<a className="button" href="#download">Download the app</a>
				</section>
				<p>Online payments are optional. Your customer pays a service fee at checkout covering the $2 platform fee and Stripe processing fees. <a href="/terms">See billing and payment terms</a>.</p>
			</div>
			<div id="download"><Download /></div>
		</main>
		<Footer />
	</>;
}
