import { useRef, useState } from "react";
import NavBar from "../components/NavBar/NavBar";
import Footer from "../components/Footer/Footer";
import { Arrow, Download, Phone, Stores } from "../components/Product";
import { screens } from "./screens";
import "./landing.css";

const trades = {
	Construction: "M3 15v-2a9 9 0 0 1 6-8m6 0a9 9 0 0 1 6 8v2M9 10V4q3-2 6 0v6M2 15h20v4H2z",
	Electrical: "M13 2 3 14h8l-1 8 11-13h-8z",
	Plumbing: "M14 6a6 6 0 0 0-7.5 7.5l-4 4a2.8 2.8 0 0 0 4 4l4-4A6 6 0 0 0 18 10l-4 4-4-4z",
	Painting: "M3 3h15v6H3zM18 6h3v6h-9v4M10.5 16h3v6h-3z",
	Landscaping: "M4 18C-1 5 14 7 21 2c1 13-3 20-14 17M2 22l13-12",
	HVAC: "M12 2v20M8.5 4 12 7.5 15.5 4M8.5 20l3.5-3.5 3.5 3.5M3.34 7l17.32 10M3.34 17 20.66 7M3 11l4.5-1.5L6.5 5M17.5 19l-1-4.5L21 13M3 13l4.5 1.5-1 4.5M17.5 5l-1 4.5L21 11",
};

function LineIcon({ path }) {
	return <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
		<path d={path} />
	</svg>;
}

function ProductPreview() {
	return (
		<div className="preview">
			<div className="orbit" aria-hidden="true" />
			<div className="back-device"><Phone screen="invoices" alt="InvoiceWays invoice maker and unpaid invoices" hero /></div>
			<div className="front-device"><Phone screen="dashboard" alt="Yearly invoice payments on the InvoiceWays dashboard" hero /></div>
			<div className="notification">
				<span><LineIcon path="m5 12 4 4L19 6" /></span>
				<div><strong>Estimate approved</strong><small>Mason Clark · $3,500.00</small></div>
				<small>now</small>
			</div>
			<svg className="rays" viewBox="0 0 72 76" aria-hidden="true">
				<path d="M10 30Q19 11 20 5M28 40Q46 20 57 18M37 58Q55 51 67 52" stroke="currentColor" strokeWidth="6" fill="none" strokeLinecap="round" />
			</svg>
		</div>
	);
}

function Tour() {
	const rail = useRef(null);
	const [edges, setEdges] = useState({ start: true, end: false });
	function step(direction) {
		const row = rail.current;
		row.scrollBy({left: direction * (row.children[1].offsetLeft - row.children[0].offsetLeft)});
	}
	function updateEdges({ currentTarget: row }) {
		setEdges({start: row.scrollLeft < 2, end: row.scrollLeft + row.clientWidth >= row.scrollWidth - 2});
	}
	return (
		<section className="tour wrap block" aria-labelledby="tour-heading">
			<div className="tour-head">
				<div>
					<p className="kicker">Inside InvoiceWays</p>
					<h2 id="tour-heading">From estimate to paid.</h2>
				</div>
				<div className="controls">
					<button disabled={edges.start} onClick={() => step(-1)} aria-label="Previous screenshot"><Arrow /></button>
					<button disabled={edges.end} onClick={() => step(1)} aria-label="Next screenshot"><Arrow /></button>
				</div>
			</div>
			<ul ref={rail} className="rail" tabIndex="0" aria-label="App screenshots" onScroll={updateEdges}>
				{screens.map(({id, alt, title}) => (
					<li key={id}><a href={`/features#${id}`} aria-label={title}>
						<img width="840" height="1826" src={`/images/${id}.webp`}
							srcSet={`/images/${id}-560.webp 560w, /images/${id}.webp 840w`}
							sizes="(max-width: 820px) 300px, 280px" alt={alt} loading="lazy" fetchPriority="low" />
					</a></li>
				))}
			</ul>
			<a className="link" href="/features">Explore all features <Arrow /></a>
		</section>
	);
}

const questions = [
	["Is InvoiceWays free?", <>Your first 10 invoices and 10 estimates are free. The limits are separate. To create an 11th invoice or an 11th estimate, you’ll need a $6.99 monthly subscription. <a href="/pricing">See pricing</a>.</>],
	["Can I turn an estimate into an invoice?", "Yes. Once your customer approves the work, convert the estimate to an invoice. Review the amounts and adjust any materials or labor that changed during the job."],
	["Can I text an invoice to a customer?", "Yes. Open the invoice, tap Send and select Text message. You can also email the invoice, use another messaging app or copy a link."],
	["Can customers pay an invoice online?", <>Yes. Connect your Stripe account to accept online payments. Your customer sees the service fee at checkout. <a href="/terms">See payment terms and fees</a>.</>],
	["Can I use InvoiceWays on a computer?", <>Yes. You can <a href="https://app.invoiceways.com">sign in on the web</a> and use the mobile app on iPhone or Android when you’re on site.</>],
	["How do I download a yearly report?", "Open Dashboard, choose the year and tap Export summary (PDF). The report groups invoices by invoice date and shows totals by month and customer."],
];

export default function Landing() {
	return (
		<>
			<NavBar />
			<main id="main">
				<section className="intro">
					<div className="wrap intro-grid">
						<div className="pitch">
							<div className="eyebrow"><LineIcon path={trades.Construction} /> Built for contractors</div>
							<h1>Send estimates.<br /> Create invoices.<br /> <span>Get paid faster.<svg viewBox="0 0 370 24" preserveAspectRatio="none" aria-hidden="true">
								<path fill="currentColor" d="M2 20C60 4 233-9 362 10Q373 12 364 15C250 6 107 10 6 24Q-2 24 2 20Z"/>
							</svg></span></h1>
							<p>Quote jobs on site, send professional invoices, and track every payment from your phone.</p>
							<Stores />
							<a href="/pricing" className="offer"><LineIcon path="M22 12a10 10 0 1 1-10-10 10 10 0 0 1 10 10m-15 0 3.5 3.5 6.5-7" />10 free invoices &amp; 10 free estimates</a>
						</div>
						<ProductPreview />
					</div>
				</section>

				<div className="trade-band">
					<ul className="wrap trades" aria-label="Trades using invoicing tools">
						{Object.entries(trades).map(([trade, path]) => <li key={trade}><LineIcon path={path} />{trade}</li>)}
					</ul>
				</div>

				<Tour />
				<section id="how-it-works" className="workflow">
					<div className="wrap block">
						<p className="kicker">How it works</p>
						<h2>Invoice a job in three steps.</h2>
						<ol>
							<li><h3>Quote the work</h3><p>Pick a customer, add the job address and list your labor and materials. Send the estimate while the walkthrough is still fresh.</p></li>
							<li><h3>Send the invoice</h3><p>Turn the approved estimate into a branded invoice. Confirm the final price, then send it by text, email or link.</p></li>
							<li><h3>Track the balance</h3><p>Record a deposit as a partial payment. Filter your invoices by status to see which customers still owe you money.</p></li>
						</ol>
						<a className="link" href="/blog/mobile-invoicing-benefits">Read the mobile invoicing guide <Arrow /></a>
					</div>
				</section>

				<section className="faq wrap block" id="faq">
					<div><p className="kicker">FAQ</p><h2>Common questions</h2></div>
					<div>{questions.map(([q, a]) => (
						<details key={q}><summary>{q}</summary><p>{a}</p></details>
					))}</div>
				</section>
				<Download />
			</main>
			<Footer />
		</>
	);
}
