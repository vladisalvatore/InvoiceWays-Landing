export function Brand() {
	return <a href="/" className="brand"><img src="/images/mark.svg" alt="" width="40" height="40" />InvoiceWays</a>;
}

export function Arrow() {
	return <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
		<path d="M4 12h16m-7-7 7 7-7 7" />
	</svg>;
}

export function Start() {
	return <a className="button" href="https://app.invoiceways.com/app">Get started free <Arrow /></a>;
}

export function Stores() {
	return (
		<div className="stores">
			<a href="https://apps.apple.com/us/app/invoice-ways/id6743766415">
				<img src="/images/appstore.svg" width="156" height="52" alt="Download on the App Store" />
			</a>
			<a href="https://play.google.com/store/apps/details?id=com.invoicewaysmobile">
				<img src="/images/playstore.png" width="176" height="52" alt="Get it on Google Play" />
			</a>
		</div>
	);
}

export function Download() {
	return <section className="download">
		<div className="wrap">
			<h2>Ready for your next job?</h2>
			<p>Get your first 10 invoices and 10 estimates free. Subscribe to create more.</p>
			<Stores />
			<a className="link" href="https://app.invoiceways.com">Open the web app <Arrow /></a>
		</div>
	</section>;
}

export function Phone({ screen, alt, hero = false }) {
	return <div className="phone">
		<img src={`/images/${screen}.webp`} srcSet={`/images/${screen}-560.webp 560w, /images/${screen}.webp 840w`}
			sizes="(max-width: 560px) 46vw, 310px" width="840" height="1826" alt={alt}
			loading={hero ? "eager" : "lazy"} fetchPriority={hero ? "high" : "auto"} />
	</div>;
}
