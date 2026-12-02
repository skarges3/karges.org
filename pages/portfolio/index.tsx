import Image from "next/image";
import Link from "next/link";
import Layout from "../../components/layout";
import { otherClients, projects } from "../../lib/projects";

function ProjectList({ featured }: { featured: boolean }) {
  return (
    <ul className="space-y-8">
      {projects
        .filter((p) => p.featured === featured)
        .map((project) => (
          <li key={project.slug}>
            <Link
              href={`/portfolio/${project.slug}`}
              className="group flex items-center gap-6 no-underline text-inherit dark:text-inherit"
            >
              <Image
                className="rounded-lg w-24 h-24 shrink-0 object-cover"
                src={project.thumbnail}
                width={192}
                height={192}
                alt=""
              />
              <span>
                <span className="block font-bold text-lime-800 dark:text-lime-400 underline underline-offset-2 decoration-1 group-hover:decoration-2">
                  {project.title}
                </span>
                <span className="block opacity-80">{project.excerpt}</span>
              </span>
            </Link>
          </li>
        ))}
    </ul>
  );
}

export default function Portfolio() {
  return (
    <Layout title="Portfolio">
      <section className="space-y-4">
        <h1 className="text-2xl font-bold">Portfolio</h1>
        <p>
          A web multi-instrumentalist focused on building performant,
          beautiful, delightful projects.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="sr-only">Featured projects</h2>
        <ProjectList featured />
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-bold mb-6">Earlier work</h2>
        <ProjectList featured={false} />
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-bold mb-4">Other select clients</h2>
        <ul className="sm:columns-2 gap-8 opacity-80">
          {otherClients.map((client) => (
            <li key={client}>{client}</li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}
