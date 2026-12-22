import React from "react";
import NavBar from "../components/NavBar/NavBar";
import Footer from "../components/Footer/Footer";

const CONTACT_EMAIL = "contact@lux-it-solutions.com";

const Email = () => <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

const Privacy = () => {
	return (
		<>
			<NavBar />
			<main id="main" className="legal">
				<h1>Privacy Policy</h1>
				<p>
					<strong>Effective date:</strong> December 22, 2026
				</p>
				<p>
					This Privacy Policy explains what information Lux IT
					Solutions LLC ("InvoiceWays", "we", "us") collects when you
					use the InvoiceWays mobile apps for iOS and Android, the web
					app, and related services (together, the "Service"), how we
					use and share it, and the choices you have. It is part of
					our <a href="/terms">Terms of Service</a>.
				</p>

				<section>
					<h3>1. Information you give us</h3>
					<p>
						<strong>Account information.</strong> When you create an
						account we collect your name, username, email address
						and password. We store passwords only in a protected,
						one-way form, so no one, including us, can read them. If
						you sign in with
						Google or Apple instead, we receive your name, email
						address and an account identifier from that provider,
						not your Google or Apple password.
					</p>
					<p>
						<strong>Business profile.</strong> Optionally, your
						business name, phone number and business address (street,
						city, state and ZIP code), a profile photo, a business
						logo and your preferred language.
					</p>
					<p>
						<strong>Your customers and documents.</strong> The
						information you enter to run your business: your
						customers' names, email addresses, phone numbers and
						addresses, and your estimates and invoices (line items,
						quantities, prices, discounts, totals, numbers and
						payment status). You decide what to enter, and you are
						responsible for having the right to give us your
						customers' information.
					</p>
					<p>
						<strong>Contacts you import.</strong> In the mobile apps
						you can import customers from your phone's contacts.
						The app asks for permission first and reads your contacts
						on your device to show you a list. Only the contacts you
						select are sent to us, and only their name, email
						address and phone number. We do not upload your address
						book.
					</p>
					<p>
						<strong>Photos.</strong> If you add a profile photo or a
						business logo, the app uses your camera or photo library
						with your permission. Only the picture you choose is
						uploaded.
					</p>
					<p>
						<strong>Problem reports.</strong> If you use "Report a
						problem", the text you type is sent to the service we use
						to track issues. No account details are attached to it
						automatically, so please do not include sensitive
						information.
					</p>
					<p>
						<strong>Messages to us.</strong> If you email us, we
						keep your message and email address to answer you.
					</p>
				</section>

				<section>
					<h3>2. Information collected when you use the Service</h3>
					<p>
						<strong>Subscriptions.</strong> Paid plans are bought
						through Apple's App Store or Google Play. We receive
						purchase information from Apple or Google, such as which
						plan you bought and whether your subscription is active,
						so we can confirm your plan. We never receive your card or bank details.
					</p>
					<p>
						<strong>Online invoice payments.</strong> If you accept
						payments through Stripe, you connect your own Stripe
						account; Stripe collects the information it needs for
						that account directly from you. We keep a reference to
						your Stripe account and, for each payment, its amount
						and status. Your customers enter
						their card details on Stripe's checkout page; we never
						see or store them.
					</p>
					<p>
						<strong>Plan usage.</strong> To apply the free plan's
						limits, we record each invoice and estimate PDF you
						create, with your email address, the document type,
						date and whether it was free.
					</p>
					<p>
						<strong>Server logs.</strong> Like most online services,
						our servers log requests to the Service, including your
						IP address, the time and basic technical information
						about the request. We use logs to keep the Service
						running, fix errors and protect against abuse. We do
						not use IP addresses to determine your location.
					</p>
					<p>
						<strong>Advertising measurement (mobile apps).</strong>{" "}
						We advertise InvoiceWays on Facebook and Instagram. To
						learn which ads bring people to the app, the iOS and
						Android apps include Meta's software development kit,
						which sends Meta app events (installing and opening the
						app, creating an account and buying a subscription),
						basic device information (device model, operating system
						and app version) and your device's advertising
						identifier: on Android, the Google advertising ID; on
						iPhone, Apple's advertising identifier only if you allow
						the app to track you when it asks. The web app does not
						use it.
					</p>
					<p>
						<strong>On your device.</strong> The apps keep you
						signed in by storing sign-in information on your device.
						On iOS, the app can remember your login in your device's
						secure storage so you can sign in again quickly; it
						stays on your device.
					</p>
				</section>

				<section>
					<h3>3. What we do not collect</h3>
					<ul>
						<li>
							We do not collect your precise or approximate
							location.
						</li>
						<li>We do not show ads in the Service.</li>
						<li>
							We never send Meta or any advertising partner your
							customers, estimates, invoices, payment details or
							business profile.
						</li>
						<li>We do not sell your personal information.</li>
					</ul>
				</section>

				<section>
					<h3>4. How we use information</h3>
					<ul>
						<li>
							To provide the Service: create and manage your
							account, store your customers and documents, generate
							PDFs of your estimates and invoices, and sync your
							data across your devices.
						</li>
						<li>
							To sign you in and keep your account secure,
							including verifying your email address and resetting
							your password.
						</li>
						<li>
							To confirm your subscription with Apple or Google,
							apply plan limits, and process online invoice
							payments through Stripe.
						</li>
						<li>
							To send you service emails, such as email
							verification, password resets and payment
							notifications.
						</li>
						<li>
							To measure how well our ads on Facebook and Instagram
							work, as described in section 2.
						</li>
						<li>To answer your questions and problem reports.</li>
						<li>
							To find and fix errors, prevent fraud and abuse, and
							improve the Service.
						</li>
						<li>To comply with the law and enforce our Terms.</li>
					</ul>
				</section>

				<section>
					<h3>5. How we share information</h3>
					<p>
						We share information only as described here, or with
						your consent:
					</p>
					<ul>
						<li>
							<strong>People you send documents to.</strong> When
							you send an estimate or invoice, your customer
							receives it with the business details and logo you
							added to it.
						</li>
						<li>
							<strong>Stripe</strong>, to process online invoice
							payments for businesses that connect a Stripe
							account. Stripe's use of information is governed by
							the{" "}
							<a href="https://stripe.com/privacy">
								Stripe Privacy Policy
							</a>
							.
						</li>
						<li>
							<strong>Apple and Google</strong>, to sign you in if
							you choose Sign in with Apple or Google, and to
							process and verify App Store and Google Play
							subscriptions.
						</li>
						<li>
							<strong>Meta Platforms</strong> (Facebook and
							Instagram), which receives the app events, device
							information and advertising identifier described in
							section 2 to measure our ads, and may link them to your
							Facebook or Instagram account. Meta's use of
							information is governed by the{" "}
							<a href="https://www.facebook.com/privacy/policy">
								Meta Privacy Policy
							</a>
							.
						</li>
						<li>
							<strong>Service providers</strong> that work on our
							behalf: hosting for our servers and websites, email
							delivery for the emails the Service sends, and issue
							tracking for the problem reports you send us.
						</li>
						<li>
							<strong>Legal and safety.</strong> When the law
							requires it, or to protect the rights, safety and
							property of our users, the public or us.
						</li>
						<li>
							<strong>Business transfers.</strong> If we are
							involved in a merger, acquisition or sale of the
							Service, information may be transferred as part of
							that deal, under this policy.
						</li>
					</ul>
					<p>
						Our service providers may use your information only to
						provide their services to us.
					</p>
				</section>

				<section>
					<h3>6. Security</h3>
					<p>
						Information sent between the apps and our servers is
						encrypted in transit (HTTPS). Passwords are hashed, and
						access to our systems is limited to people who need it to
						run the Service. No system is perfectly secure, so we
						cannot guarantee absolute security; please use a strong,
						unique password.
					</p>
				</section>

				<section>
					<h3>
						7. How long we keep information, and deleting your
						account
					</h3>
					<p>
						We keep your account information, customers and
						documents while your account is active.
					</p>
					<p>
						You can delete your account at any time in the app
						(Account settings), or by following the steps on our{" "}
						<a href="/account-deletion">Account Deletion</a> page.
						When you delete your account, we delete or anonymize
						your account information, business profile, customers,
						estimates, invoices and uploaded images within 30 days,
						except for:
					</p>
					<ul>
						<li>
							the plan usage records described in section 2 (your
							email address and the dates of documents you
							created), which we keep so that free-plan limits
							cannot be reset by creating a new account;
						</li>
						<li>
							records we must keep by law, for example for tax or
							accounting, or to resolve disputes and enforce our
							Terms.
						</li>
					</ul>
					<p>
						Server logs are overwritten automatically on a rolling
						basis. Deleting your account does not cancel an App Store
						or Google Play subscription; cancel it in your store
						account settings. Information that Stripe, Apple or
						Google hold is kept under their own policies.
					</p>
				</section>

				<section>
					<h3>8. Your choices and rights</h3>
					<ul>
						<li>
							<strong>Access and correction.</strong> You can see
							and edit your profile, customers and documents in the
							app at any time.
						</li>
						<li>
							<strong>Deletion.</strong> You can delete your
							account as described in section 7.
						</li>
						<li>
							<strong>Permissions.</strong> You can turn off
							access to contacts, camera and photos in your phone's
							settings at any time. The rest of the app keeps
							working.
						</li>
						<li>
							<strong>Advertising.</strong> On iPhone the app asks
							before tracking you; you can change your answer in
							Settings → Privacy &amp; Security → Tracking. On
							Android you can delete or reset your advertising ID in
							your phone's settings (Settings → Google → Ads, or
							Settings → Privacy → Ads). In your Facebook or
							Instagram account you can review and disconnect
							activity that apps share with Meta under "Your activity
							off Meta technologies".
						</li>
						<li>
							<strong>Emails.</strong> We send only service emails
							needed to run your account, not marketing.
						</li>
					</ul>
					<p>
						Depending on where you live, for example in California
						or the European Economic Area, you may have the right to
						request a copy of your personal information, ask us to
						correct or delete it, object to or restrict certain
						processing, or receive it in a portable format. To make
						a request, email us at <Email /> from the address on
						your account. We will respond within the time the law
						requires and will not discriminate against you for using
						these rights. You may also complain to your local data
						protection authority.
					</p>
				</section>

				<section>
					<h3>9. Where we process information</h3>
					<p>
						We are based in the United States, and we and our service
						providers may process your information in the United
						States and other countries, whose data protection laws
						may differ from those where you live. Where the law
						requires, we use appropriate safeguards for these
						transfers.
					</p>
				</section>

				<section>
					<h3>10. Children</h3>
					<p>
						The Service is for businesses and adults. It is not
						intended for anyone under 18, and we do not knowingly
						collect personal information from children. If you
						believe a child has given us personal information,
						contact us and we will delete it.
					</p>
				</section>

				<section>
					<h3>11. Changes to this policy</h3>
					<p>
						We may update this Privacy Policy from time to time. The
						date at the top shows when it last changed. If a change
						is material, we will tell you in the app or by email at
						least 15 days before it takes effect.
					</p>
				</section>

				<section>
					<h3>12. Contact us</h3>
					<p>
						Questions or requests about your privacy: <Email />
					</p>
					<p>Lux IT Solutions LLC</p>
					<p>In the app: Account → Report a problem</p>
				</section>
			</main>
			<Footer />
		</>
	);
};

export default Privacy;
