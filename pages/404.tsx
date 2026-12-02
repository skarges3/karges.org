import Link from "next/link";
import Layout from "../components/layout";

export default function NotFound() {
  return (
    <Layout title="404: Not Found">
      <section className="space-y-4">
        <h2 className="font-bold tracking-widest uppercase">404: Not Found</h2>
        <p>
          Nothing here. <Link href="/">Head back home</Link>.
        </p>
      </section>
    </Layout>
  );
}
