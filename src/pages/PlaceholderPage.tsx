import { Link } from "react-router-dom";

export default function PlaceholderPage({ title }: { title: string }) {
  return (
    <section className="py-20">
      <div className="container-nexus">
        <div className="card p-12 text-center max-w-2xl mx-auto">
          <h2 className="text-heading text-2xl font-display text-ink-900 dark:text-ink-100 mb-3">
            {title}
          </h2>
          <p className="text-ink-500 dark:text-ink-400 mb-6">
            This area is under construction. Stay tuned.
          </p>
          <Link to="/" className="btn-primary">
            Go home
          </Link>
        </div>
      </div>
    </section>
  );
}