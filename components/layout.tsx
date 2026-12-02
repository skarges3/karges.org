import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const SITE_TITLE = "Spencer Karges";
const SITE_DESCRIPTION = "Spencer Karges, developer and designer.";

const links = [
  { href: "/portfolio", label: "Portfolio", external: false },
  { href: "https://github.com/skarges3", label: "GitHub", external: true },
];

export default function Layout({
  title,
  home = false,
  children,
}: {
  title?: string;
  home?: boolean;
  children: React.ReactNode;
}) {
  const avatar = (
    <Image
      priority
      className="avatar rounded-full w-24 h-24 object-cover"
      src="/images/Profile-Illustration.JPG"
      height={144}
      width={144}
      alt="Illustration of me, my partner Sarah, and our cat Theo."
    />
  );

  return (
    <>
      <Head>
        <link rel="icon" type="image/svg+xml" href="https://fav.farm/🔰" />
        <link rel="mask-icon" href="https://fav.farm/🔰" color="#ff0000" />
        <title>{title ? `${title} - ${SITE_TITLE}` : SITE_TITLE}</title>
        <meta name="description" content={SITE_DESCRIPTION} />
        <meta
          property="og:image"
          content="https://www.karges.org/images/preview_image.jpg"
        />
        <meta property="og:title" content={SITE_TITLE} />
        <meta name="twitter:card" content="summary_large_image" />
        <script
          defer
          data-domain="karges.org"
          src="https://plausible.io/js/plausible.js"
        ></script>
      </Head>
      <main className="max-w-prose px-4 mx-auto my-16 font-sans text-lg">
        <header className="flex items-center gap-6 mb-12">
          {home ? (
            avatar
          ) : (
            <Link href="/" aria-label="Home" className="shrink-0 rounded-full">
              {avatar}
            </Link>
          )}
          <div>
            {home ? (
              <h1 className="site-name text-3xl font-bold">Spencer Karges</h1>
            ) : (
              <p className="site-name text-3xl font-bold">
                <Link href="/" className="text-inherit no-underline dark:text-inherit">
                  Spencer Karges
                </Link>
              </p>
            )}
            <p className="site-role opacity-80">Developer &amp; Designer</p>
          </div>
        </header>
        {children}
        <footer className="mt-12">
          <nav>
            <ul className="flex gap-4 text-base">
              {!home && (
                <li>
                  <Link href="/">Home</Link>
                </li>
              )}
              {links.map(({ href, label, external }) => (
                <li key={href}>
                  {external ? (
                    <a href={href} target="_blank" rel="noopener noreferrer">
                      {label}
                    </a>
                  ) : (
                    <Link href={href}>{label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </footer>
      </main>
    </>
  );
}
