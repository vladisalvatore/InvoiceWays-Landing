import styles from "../BlogPost.module.css";
import NavBar from "../../../components/NavBar/NavBar";
import Footer from "../../../components/Footer/Footer";

export default function MobileEstimatesVsWordDocs() {
	return <>
		<NavBar />
		<main id="main">
			<article className={styles.article}>
				<header className="hero"><div className="hero-content">
					<h1>Mobile estimates vs. Word templates for contractors</h1>
					<p>Which works better for the way you quote jobs?</p>
				</div></header>
				<div className={styles.blogHeaderImage}>
					<img width="1200" height="675" src="/images/mobile-estimates-vs-docs.webp" alt="Mobile estimates compared with Word documents" />
				</div>
				<div className={styles.articleBody}>
					<p>A Word template gives you room for custom layouts, long project descriptions and detailed exclusions. A mobile estimating app is handy when you quote several jobs a day and use the same customer information again for billing.</p>
					<h2>What happens when the scope changes?</h2>
					<p>Suppose a homeowner adds two rooms to a painting job. In Word, you might need to edit a table, check the math, export another PDF and keep the versions straight. With an estimating app, change the quantities, check the revised total and send the customer the new estimate from your phone.</p>
					<h2>Compare the work at each stage</h2>
					<table className={styles.compare}>
						<thead><tr><th>Task</th><th>Word template</th><th>InvoiceWays</th></tr></thead>
						<tbody>
							<tr><th scope="row">Start a quote</th><td>Copy a template and fill in the customer details.</td><td>Pick a saved customer and add the job address.</td></tr>
							<tr><th scope="row">Share it</th><td>Save a copy and attach it to a message.</td><td>Send a link for review and approval.</td></tr>
							<tr><th scope="row">Bill the job</th><td>Transfer the final amounts to an invoice.</td><td>Convert the approved estimate and review the line items.</td></tr>
						</tbody>
					</table>
					<h2>Try one typical job</h2>
					<p>Take a recent quote and recreate it in the app. Compare the totals, preview the PDF and check that the description makes sense to a customer. If most of your quotes follow that pattern, a mobile workflow can save you repeat data entry on every job.</p>
					<p><a href="/features#estimate">Explore the estimate maker</a> or follow a <a href="/blog/mobile-invoicing-benefits">worked example from quote to payment</a>.</p>
				</div>
			</article>
		</main>
		<Footer />
	</>;
}
