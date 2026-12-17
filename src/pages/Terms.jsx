import React from "react";
import NavBar from "../components/NavBar/NavBar";
import Footer from "../components/Footer/Footer";

const CONTACT_EMAIL = "contact@lux-it-solutions.com";

const Email = () => <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

const Terms = () => {
	return (
		<>
			<NavBar />
			<main id="main" className="legal">
				<h1>Terms of Service</h1>
				<p>
					<strong>Effective date:</strong> December 11, 2026
				</p>
				<p>
					These Terms of Service ("Terms") are an agreement between
					you and Lux IT Solutions LLC ("InvoiceWays", "we", "us").
					They cover your use of the InvoiceWays mobile apps for iOS
					and Android, the web app, and related services (together,
					the "Service").
				</p>

				<section>
					<h3>1. Accepting these Terms</h3>
					<p>
						By creating an account or using the Service, you agree
						to these Terms and to our{" "}
						<a href="/privacy">Privacy Policy</a>. If you do not
						agree, do not use the Service.
					</p>
					<p>
						You must be at least 18 years old and able to enter a
						binding contract. If you use the Service for a business,
						you confirm that you are authorized to accept these
						Terms on behalf of that business, and "you" includes the
						business.
					</p>
				</section>

				<section>
					<h3>2. The Service</h3>
					<p>
						InvoiceWays is a tool for small businesses and
						independent professionals to manage customers, create
						estimates and invoices, send them, and accept online
						payments. The Service is offered in English and Spanish.
					</p>
					<p>
						InvoiceWays is software, not a bank, payment processor,
						accountant, tax adviser or lawyer. We do not check that
						your documents are correct, complete or legally
						compliant. You decide what your estimates and invoices
						say, including prices, taxes and payment terms.
					</p>
					<p>
						We may add, change or remove features at any time. If we
						remove a feature in a way that substantially reduces
						what a paid plan includes, we will give you reasonable
						notice where we can.
					</p>
				</section>

				<section>
					<h3>3. Your account</h3>
					<p>
						You can sign up with an email address and password, or
						with Google or Apple. You agree to:
					</p>
					<ul>
						<li>give accurate information and keep it up to date;</li>
						<li>
							keep your login details secure and not share your
							account;
						</li>
						<li>
							tell us promptly at <Email /> if you think someone
							has accessed your account without permission.
						</li>
					</ul>
					<p>
						You are responsible for everything that happens under
						your account, unless it results from our failure to take
						reasonable security measures.
					</p>
				</section>

				<section>
					<h3>4. Plans, subscriptions and billing</h3>
					<p>
						<strong>Free plan.</strong> You can create up to 10
						invoices and 10 estimates at no cost. These limits apply
						separately. Once you reach the limit for invoices or
						estimates, you need an active subscription to create more
						documents of that type. We may change the free plan's
						limits.
					</p>
					<p>
						<strong>Paid subscription.</strong> The paid plan costs
						$6.99 per month and is sold through Apple's App Store or
						Google Play as an in-app purchase. The price, billing
						period and what the plan includes are shown before you
						buy.
					</p>
					<p>
						<strong>Automatic renewal.</strong> Your subscription
						renews automatically at the end of each billing period,
						at the then-current price, until you cancel. Payment is
						charged to your Apple or Google account. You can cancel
						at any time in your App Store or Google Play account
						settings. Cancellation takes effect at the end of the
						current billing period, and you keep paid features until
						then. Deleting the app or your InvoiceWays account does
						not by itself cancel a store subscription.
					</p>
					<p>
						<strong>Refunds.</strong> Because Apple and Google
						process subscription payments, refund requests are
						handled by them under their own policies. We cannot
						issue refunds for purchases made through their stores.
					</p>
					<p>
						<strong>Price changes.</strong> If we change the
						subscription price, Apple or Google will notify you as
						their rules require. Where required, you will be asked
						to agree to the new price before it applies.
					</p>
					<p>
						<strong>Taxes.</strong> Prices may not include taxes.
						Apple or Google may add applicable taxes at purchase.
					</p>
				</section>

				<section>
					<h3>5. Online payments through Stripe</h3>
					<p>
						The Service lets you accept card and other online
						payments from your customers by connecting a Stripe
						account. Payment processing services for InvoiceWays
						users are provided by Stripe and are subject to the{" "}
						<a href="https://stripe.com/connect-account/legal">
							Stripe Connected Account Agreement
						</a>
						, which includes the{" "}
						<a href="https://stripe.com/legal/ssa">
							Stripe Services Agreement
						</a>{" "}
						(together, the "Stripe Terms"). By connecting a Stripe
						account through InvoiceWays, you agree to the Stripe
						Terms, as Stripe may update them. As a condition of
						InvoiceWays enabling payment processing through Stripe,
						you agree to give us accurate and complete information
						about you and your business, and you authorize us to
						share it, and transaction information about your use of
						Stripe, with Stripe.
					</p>
					<p>When you accept payments:</p>
					<ul>
						<li>
							Stripe, not InvoiceWays, processes the payment and
							pays out funds to you. We never hold your money.
						</li>
						<li>
							The agreement to pay is between you and your
							customer. We are not a party to it, and we are not
							responsible for your customers' payments,
							chargebacks, refunds or disputes.
						</li>
						<li>
							InvoiceWays charges a platform fee of US $2.00 per
							online payment. The platform fee and Stripe's
							processing fees are added to the invoice amount as a
							service fee, which your customer sees and pays at
							checkout.
						</li>
						<li>
							Stripe may require identity checks, hold funds or
							refuse to process payments under the Stripe Terms.
							We do not control those decisions.
						</li>
					</ul>
					<p>
						You can disconnect your Stripe account from InvoiceWays
						at any time in the app. Disconnecting stops new online
						payments through InvoiceWays but does not close your
						Stripe account.
					</p>
				</section>

				<section>
					<h3>6. Your content and data</h3>
					<p>
						"Your Content" means everything you put into the
						Service: your business details, logo, profile photo,
						customer information, estimates, invoices and payment
						records.
					</p>
					<p>
						You own Your Content. You give us a limited license to
						store, process, display and send it only as needed to
						run and improve the Service for you, for example to
						generate PDFs, email documents to your customers and
						sync your data across devices. We do not sell Your
						Content.
					</p>
					<p>
						You confirm that you have the right to give us Your
						Content, including your customers' contact details. This
						includes contacts you import from your phone. You are
						responsible for following privacy and marketing laws
						that apply when you contact your customers.
					</p>
					<p>
						How we collect and use personal information is explained
						in our <a href="/privacy">Privacy Policy</a>.
					</p>
					<p>
						You are responsible for keeping your own copies of
						records you need for tax or legal purposes.
					</p>
				</section>

				<section>
					<h3>7. Acceptable use</h3>
					<p>You agree not to use the Service to:</p>
					<ul>
						<li>
							send fraudulent, misleading or fake estimates or
							invoices, or request payment for goods or services
							you do not provide;
						</li>
						<li>
							break any law, including tax, consumer protection,
							privacy or anti-spam laws;
						</li>
						<li>
							sell products or services that Stripe or the app
							stores prohibit;
						</li>
						<li>
							harass people or send unsolicited messages in bulk;
						</li>
						<li>
							upload content that infringes someone else's rights,
							or that contains malware;
						</li>
						<li>
							access the Service by automated means, reverse
							engineer it, or try to get around its limits or
							security, except where the law allows;
						</li>
						<li>
							resell or sublicense the Service without our written
							permission.
						</li>
					</ul>
				</section>

				<section>
					<h3>8. Our intellectual property</h3>
					<p>
						The Service, including the apps, software, design,
						document templates and the InvoiceWays name and logo,
						belongs to us or our licensors. Subject to these Terms,
						we give you a personal, non-exclusive, non-transferable,
						revocable license to use the Service for your business.
						You may use our document templates for invoices and
						estimates you create in the Service.
					</p>
					<p>
						If you send us feedback or ideas, we may use them
						without any obligation to you.
					</p>
				</section>

				<section>
					<h3>9. Third-party services and app stores</h3>
					<p>
						The Service works with services we do not control,
						including Apple, Google, Stripe and email providers.
						Their own terms apply to your use of them, and we are
						not responsible for them.
					</p>
					<p>
						<strong>Apple.</strong> If you downloaded the app from
						Apple's App Store:
					</p>
					<ul>
						<li>
							these Terms are between you and us, not Apple, and
							we, not Apple, are responsible for the app and its
							content;
						</li>
						<li>
							Apple has no obligation to provide maintenance or
							support for the app;
						</li>
						<li>
							if the app fails to meet any applicable warranty,
							you may notify Apple, and Apple will refund the
							purchase price, if any. To the extent the law
							allows, Apple has no other warranty obligation for
							the app;
						</li>
						<li>
							Apple is not responsible for handling any claims
							about the app, including product liability, failure
							to meet legal requirements, consumer protection
							claims, or claims that the app infringes someone's
							intellectual property;
						</li>
						<li>
							you confirm that you are not in a country subject to
							a U.S. government embargo, and that you are not on
							any U.S. government list of prohibited or restricted
							parties;
						</li>
						<li>
							Apple and its subsidiaries are third-party
							beneficiaries of these Terms and may enforce them
							against you.
						</li>
					</ul>
					<p>
						You must also follow the usage rules in the App Store
						and Google Play terms.
					</p>
				</section>

				<section>
					<h3>10. Ending your use of the Service</h3>
					<p>
						<strong>By you.</strong> You can stop using the Service
						at any time, and you can delete your account in the app
						under account settings (see also{" "}
						<a href="/account-deletion">Account Deletion</a>).
						Remember to cancel any store subscription separately
						(section 4). When you delete your account, we delete or
						anonymize Your Content within 30 days, except where we
						must keep some records by law or to resolve disputes, as
						described in our <a href="/privacy">Privacy Policy</a>.
					</p>
					<p>
						<strong>By us.</strong> We may suspend or close your
						account if you seriously or repeatedly break these
						Terms, if your use creates legal risk or harm to others,
						or if the law requires it. Where reasonable, we will
						tell you first and give you a chance to fix the problem
						and download your data. We may also stop offering the
						Service entirely, with at least 30 days' notice.
					</p>
					<p>
						Sections 6 (license to Your Content for wind-down only),
						8, 11, 12, 13, 14 and 16 continue after your account
						ends.
					</p>
				</section>

				<section>
					<h3>11. Disclaimers</h3>
					<p>
						To the fullest extent the law allows, the Service is
						provided "as is" and "as available". We do not promise
						that it will be uninterrupted, error-free or secure, or
						that calculations, totals, tax amounts or PDFs will be
						free of mistakes. You are responsible for reviewing your
						documents before you send them. We disclaim all implied
						warranties, including merchantability, fitness for a
						particular purpose and non-infringement.
					</p>
					<p>
						Nothing in the Service is legal, tax, accounting or
						financial advice.
					</p>
					<p>
						Some places do not allow certain warranties to be
						excluded, so some of these disclaimers may not apply to
						you.
					</p>
				</section>

				<section>
					<h3>12. Limitation of liability</h3>
					<p>To the fullest extent the law allows:</p>
					<ul>
						<li>
							we are not liable for indirect, incidental, special,
							consequential or punitive damages, or for lost
							profits, revenue, data or business opportunities,
							even if we were told they were possible;
						</li>
						<li>
							we are not liable for amounts your customers fail to
							pay, for chargebacks, or for decisions made by
							Stripe, Apple or Google;
						</li>
						<li>
							our total liability for all claims about the Service
							is limited to the greater of (a) the amount you paid
							for the Service in the 12 months before the claim
							arose, or (b) US $100.
						</li>
					</ul>
					<p>
						These limits do not apply where the law does not allow
						them, such as liability for fraud or for death or
						personal injury caused by negligence.
					</p>
				</section>

				<section>
					<h3>13. Indemnification</h3>
					<p>
						You agree to defend and indemnify InvoiceWays and its
						owners and contractors against third-party claims,
						losses and reasonable legal costs arising from Your
						Content, your dealings with your customers, your use of
						payments, or your breach of these Terms or of the law.
					</p>
				</section>

				<section>
					<h3>14. Governing law and disputes</h3>
					<p>
						These Terms are governed by the laws of the State of
						Georgia, USA, without regard to its conflict-of-law
						rules.
					</p>
					<p>
						If you have a problem with the Service, please contact
						us first at <Email />. Most issues can be solved that
						way. If a dispute is not resolved within 30 days, either
						of us may bring it in the state or federal courts
						located in the State of Georgia, and both of us consent
						to those courts' jurisdiction. Either of us may instead
						bring an individual claim in small claims court if it
						qualifies.
					</p>
					<p>
						If you are a consumer living outside the United States,
						you keep any rights the mandatory laws of your country
						give you.
					</p>
				</section>

				<section>
					<h3>15. Changes to these Terms</h3>
					<p>
						We may update these Terms from time to time. If a change
						is material, we will tell you in the app or by email at
						least 15 days before it takes effect. The date at the
						top shows when these Terms last changed. If you keep
						using the Service after a change takes effect, you
						accept the updated Terms. If you do not agree, stop
						using the Service and cancel your subscription.
					</p>
				</section>

				<section>
					<h3>16. General terms</h3>
					<ul>
						<li>
							<strong>Entire agreement.</strong> These Terms, the
							Privacy Policy and any terms shown at purchase are
							the whole agreement between you and us about the
							Service.
						</li>
						<li>
							<strong>Severability.</strong> If a court finds part
							of these Terms unenforceable, the rest stays in
							effect.
						</li>
						<li>
							<strong>No waiver.</strong> If we do not enforce a
							term right away, we can still enforce it later.
						</li>
						<li>
							<strong>Assignment.</strong> You may not transfer
							these Terms without our consent. We may transfer
							them as part of a merger, acquisition or sale of the
							Service.
						</li>
						<li>
							<strong>Force majeure.</strong> Neither of us is
							responsible for delays caused by events beyond
							reasonable control, such as outages at our hosting
							or payment providers.
						</li>
						<li>
							<strong>Language.</strong> These Terms may be
							provided in English and Spanish. If the two versions
							conflict, the English version controls, unless local
							law requires otherwise.
						</li>
						<li>
							<strong>Notices.</strong> We may send notices to the
							email address on your account. You can send notices
							to us at the contact details below.
						</li>
					</ul>
				</section>

				<section>
					<h3>17. Contact us</h3>
					<p>Lux IT Solutions LLC</p>
					<p>
						Email: <Email />
					</p>
					<p>In the app: Account → Report a problem</p>
				</section>
			</main>
			<Footer />
		</>
	);
};

export default Terms;
