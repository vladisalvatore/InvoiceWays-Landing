import React from "react";
import styles from "./Blog.module.css";
import NavBar from "../../components/NavBar/NavBar";
import Footer from "../../components/Footer/Footer";

/**
 * Static list of posts. In a real project, you might fetch from CMS or JSON.
 */
const posts = [
	{
		slug: "/blog/mobile-invoicing-benefits",
		title: "Mobile Invoicing App Benefits for Contractors & Freelancers",
		excerpt:
			"Follow a fence repair job from the first walkthrough to the final payment, including how to record a deposit.",
		img: "/images/mobile-invoicing-benefits.webp",
	},
	{
		slug: "/blog/mobile-estimates-vs-word-docs",
		title: "Mobile Estimates vs. Word Templates for Contractors",
		excerpt:
			"Compare two ways to quote a job, update the scope and send the final bill.",
		img: "/images/mobile-estimates-vs-docs.webp",
	},
	// 🔜  Add more posts here as you publish them
];

const Blog = () => (
	<>
		<NavBar />

		<header className="hero">
			<div className="container hero-content">
				<div className="page-hero-text">
					<h1>Invoicing and estimating guides</h1>
				</div>
			</div>
		</header>
		<main
			className={styles.blogIndex}
			itemScope
			itemType="https://schema.org/Blog"
		>
			<section className={styles.cardGrid}>
				{posts.map((post) => (
					<article
						key={post.slug}
						className={styles.card}
						itemScope
						itemType="https://schema.org/BlogPosting"
					>
						<a
							href={post.slug}
							className={styles.cardLink}
							itemProp="url"
						>
							<div className={styles.cardImageWrapper}>
								<img
									src={post.img}
									alt={post.title}
									className={styles.cardImage}
									itemProp="image"
								/>
							</div>
							<div className={styles.cardContent}>
								<h2
									className={styles.cardTitle}
									itemProp="headline"
								>
									{post.title}
								</h2>
								<p
									className={styles.cardExcerpt}
									itemProp="description"
								>
									{post.excerpt}
								</p>
							</div>
						</a>
					</article>
				))}
			</section>
		</main>
		<Footer />
	</>
);

export default Blog;
