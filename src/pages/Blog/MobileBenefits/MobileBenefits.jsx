import styles from "../BlogPost.module.css";
import NavBar from "../../../components/NavBar/NavBar";
import Footer from "../../../components/Footer/Footer";

export default function MobileBenefits() {
	return <>
		<NavBar />
		<main id="main">
			<article className={styles.article}>
				<header className="hero"><div className="hero-content">
					<h1>Mobile invoicing for contractors and freelancers</h1>
					<p>How to take a small job from the first visit to the final payment.</p>
				</div></header>
				<div className={styles.blogHeaderImage}>
					<img src="/images/mobile-invoicing-benefits.webp" width="1200" height="675" alt="Contractor reviewing a job on a phone" />
				</div>
				<div className={styles.articleBody}>
					<p>Imagine you’ve just walked a property with a homeowner who wants a fence repaired. You have the measurements, the parts list and a price in mind. Here’s how to put that information to work before you drive away.</p>
					<h2>Write a quote while the details are fresh</h2>
					<p>Save the customer’s name and the job address. Add a separate line for each material and another for labor. For example, six panels at $80 each cost $480. Four hours at $60 add $240, bringing your estimate to $720 before any applicable tax.</p>
					<h2>Give the customer a copy to review</h2>
					<p>Include a description of what the price covers. Does the job include hauling away the old panels? Mention it now. Preview the estimate and send the link by text or email. If the scope changes, update the estimate and confirm the new total before starting work.</p>
					<h2>Convert the approved estimate into an invoice</h2>
					<p>Reusing the estimate saves you from entering the same address, quantities and rates twice. Check the final materials against your receipts and make sure the agreed changes appear on the invoice.</p>
					<h2>Record a deposit and track the remainder</h2>
					<p>If your customer has paid $200 toward a $720 invoice, mark it partially paid and record the $200. That leaves $520 to collect. Use the partial payment filter when you follow up, and mark the invoice paid once the balance arrives.</p>
					<h2>Review your records</h2>
					<p>Open the dashboard to check the year’s payments. Export a PDF summary for a breakdown by month and customer. The report groups payments by the year of the invoice, which is useful to remember when a December job is paid in January.</p>
					<p><a href="/features">See the InvoiceWays screens for each step</a> or <a href="/pricing">compare free and paid plans</a>.</p>
				</div>
			</article>
		</main>
		<Footer />
	</>;
}
