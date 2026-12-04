import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section page-top">
      <div className="container narrow">
        <p className="eyebrow">404</p>
        <h1>That page doesn’t exist</h1>
        <p className="lede">The link may be out of date. Everything is reachable from the project list.</p>
        <div className="actions">
          <Link to="/projects" className="btn btn-primary">Browse projects</Link>
          <Link to="/" className="btn">Home</Link>
        </div>
      </div>
    </section>
  );
}
