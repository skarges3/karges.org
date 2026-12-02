import type { GetStaticPaths, GetStaticProps } from "next";
import Image from "next/image";
import Link from "next/link";
import Layout from "../../components/layout";
import { getProject, Project, projects } from "../../lib/projects";

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: projects.map(({ slug }) => ({ params: { slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<{ project: Project }> = async ({
  params,
}) => {
  const project = getProject(String(params?.slug));
  if (!project) return { notFound: true };
  return { props: { project } };
};

export default function ProjectPage({ project }: { project: Project }) {
  return (
    <Layout title={project.title}>
      <p className="text-base mb-6">
        <Link href="/portfolio">&larr; Portfolio</Link>
      </p>

      <section className="space-y-4">
        <h1 className="text-2xl font-bold">{project.title}</h1>
        <p className="opacity-80">{project.excerpt}</p>
        <p className="text-base opacity-80">{project.tags.join(" · ")}</p>
        {project.link && (
          <p>
            <a href={project.link} target="_blank" rel="noopener noreferrer">
              Visit {new URL(project.link).hostname.replace(/^www\./, "")}
            </a>
          </p>
        )}
      </section>

      <section className="mt-10 space-y-2">
        <h2 className="text-xl font-bold">Thesis</h2>
        <p>{project.thesis}</p>
      </section>

      <section className="mt-10 space-y-6">
        <h2 className="sr-only">Screenshots</h2>
        {project.images.map((image) => (
          <figure key={image.src}>
            <Image
              className="rounded-lg w-full h-auto"
              src={image.src}
              width={image.width}
              height={image.height}
              sizes="(min-width: 768px) 65ch, 100vw"
              alt={image.alt}
            />
          </figure>
        ))}
      </section>

      <section className="mt-10 space-y-2">
        <h2 className="text-xl font-bold">Contributions</h2>
        <ul className="list-disc pl-6 space-y-1">
          {project.contributions.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}
