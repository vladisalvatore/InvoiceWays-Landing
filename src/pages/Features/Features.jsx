import NavBar from "../../components/NavBar/NavBar";
import Footer from "../../components/Footer/Footer";
import { Arrow, Download, Phone } from "../../components/Product";
import { screens } from "../screens";
import styles from "./Features.module.css";

export default function Features() {
	return <>
		<NavBar />
		<main id="main">
			<header className="hero">
				<div className="hero-content">
					<p className="kicker">Features</p>
					<h1>Estimates, invoices and payment tracking for contractors</h1>
					<p>Follow a job from the first quote to your annual report.</p>
				</div>
			</header>
			<div className={`wrap block ${styles.list}`}>
				{screens.map(({id, title, text, alt}, i) => (
					<section key={id} id={id} className={styles.feature}>
						<div className={styles.image}>
							{id === "summary" || id === "approval" ?
								<img src={`/images/${id}.webp`} srcSet={`/images/${id}-560.webp 560w, /images/${id}.webp 840w`} sizes="260px" width="840" height="1826" loading="lazy" alt={alt} /> :
								<Phone screen={id} alt={alt} hero={!i} />}
						</div>
						<div>
							<p className="kicker">0{i + 1} / 07</p>
							<h2>{title}</h2>
							<p className={styles.description}>{text}</p>
							{i === 0 && <a className="link" href="/blog/mobile-estimates-vs-word-docs">Compare mobile estimates with Word <Arrow /></a>}
							{i === 5 && <p>To collect payments online, connect a Stripe account and send a payment link. <a href="/terms">Review fees and terms</a>.</p>}
							{i === screens.length - 1 && <a className="link" href="/pricing">Compare plans <Arrow /></a>}
						</div>
					</section>
				))}
			</div>
			<Download />
		</main>
		<Footer />
	</>;
}
