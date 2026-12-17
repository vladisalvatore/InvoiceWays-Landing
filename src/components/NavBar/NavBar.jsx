import { useRef, useState } from "react";
import styles from "./NavBar.module.css";
import { Brand, Start } from "../Product";

export default function NavBar() {
	const [open, setOpen] = useState(false);
	const toggle = useRef(null);
	return (
		<header className={styles.header} onKeyDown={event => {
			if (event.key === "Escape" && open) {
				setOpen(false);
				toggle.current.focus();
			}
		}} onBlur={event => {
			if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
		}}>
			<a className={styles.skip} href="#main">Skip navigation</a>
			<div className={`wrap ${styles.bar}`}>
				<Brand />
				<button className={styles.toggle} ref={toggle} aria-expanded={open}
					aria-controls="navigation" aria-label={open ? "Close menu" : "Open menu"}
					onClick={() => setOpen(!open)}>
					<svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
						<path d={open ? "M5 5l14 14M19 5L5 19" : "M2 6h20M2 12h20M2 18h20"} />
					</svg>
				</button>
				<nav id="navigation" aria-label="Main" className={open ? styles.open : ""} onClick={() => setOpen(false)}>
					<a href="/features">Features</a>
					<a href="/#how-it-works">How it works</a>
					<a href="/pricing">Pricing</a>
					<a href="/#faq">FAQ</a>
					<a href="/blog">Blog</a>
					<a className={styles.mobileLogin} href="https://app.invoiceways.com">Log in</a>
				</nav>
				<div className={styles.actions}>
					<a className={styles.login} href="https://app.invoiceways.com">Log in</a>
					<Start />
				</div>
			</div>
		</header>
	);
}
