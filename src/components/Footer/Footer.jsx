import { Brand } from "../Product";

export default function Footer() {
	return (
		<footer className="site-footer">
			<div className="wrap">
				<div><Brand /><p>© {new Date().getFullYear()} Lux IT Solutions LLC</p></div>
				<nav aria-label="Company">
					<a href="/about">About</a>
					<a href="/features">Features</a>
					<a href="/pricing">Pricing</a>
					<a href="/blog">Blog</a>
					<a href="mailto:contact@lux-it-solutions.com">Support</a>
				</nav>
				<nav aria-label="Social">
					<a href="https://www.youtube.com/channel/UCXc6bpF8ad-0diXJrlQD2-w">YouTube</a>
					<a href="https://www.instagram.com/invoiceways">Instagram</a>
				</nav>
				<nav aria-label="Legal">
					<a href="/privacy">Privacy Policy</a>
					<a href="/terms">Terms of Service</a>
					<a href="/account-deletion">Account Deletion</a>
				</nav>
			</div>
		</footer>
	);
}
