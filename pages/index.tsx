import Layout from "../components/layout";

export default function Home() {
  return (
    <Layout home>
      <section className="space-y-4">
        <p>Hi. I&rsquo;m Spencer Karges.</p>
        <p>
          I&rsquo;ve been tinkering on the web for nearly a decade now, but
          still have a lot to learn.
        </p>
        <p>
          Currently I work at{" "}
          <a
            href="https://www.watchesofswitzerland.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Watches of Switzerland
          </a>{" "}
          as a Senior Developer. Formerly{" "}
          <a href="https://www.85sixty.com" target="_blank" rel="noopener noreferrer">
            85SIXTY
          </a>
          ,{" "}
          <a href="https://corra.com" target="_blank" rel="noopener noreferrer">
            Corra
          </a>
          ,{" "}
          <a href="https://smakkstudios.com" target="_blank" rel="noopener noreferrer">
            SMAKK Studios
          </a>
          .
        </p>
      </section>
    </Layout>
  );
}
