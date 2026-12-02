/** @type {import('next').NextConfig} */
module.exports = {
  // The blog was removed; send old post and feed links to the home page.
  async redirects() {
    return [
      { source: "/posts/:path*", destination: "/", permanent: true },
      { source: "/rss.xml", destination: "/", permanent: true },
    ];
  },
};
