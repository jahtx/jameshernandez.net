import { Link } from 'gatsby';
import WideLayout from 'layouts/WideLayout';
import { Breadcrumb } from 'react-bootstrap';
import PortfolioCard from 'components/PortfolioCard';
import { portfolioProjects } from 'assets/portfolio-projects';
import './portfolio.scss';

const featured = portfolioProjects.filter((project) => project.featured);
const earlier = portfolioProjects.filter((project) => !project.featured);

const PortfolioPage: React.FC = () => {
  return (
    <WideLayout>
      <div className="container-wide portfolio-page">
        <Breadcrumb className="portfolio-breadcrumb">
          <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
          <Breadcrumb.Item active>Portfolio</Breadcrumb.Item>
        </Breadcrumb>
        <header className="portfolio-header">
          <h1 className="editorial-display">Portfolio</h1>
          <p className="editorial-lead">
            Selected work in product design, enterprise modernization, design
            systems, and front-end engineering.
          </p>
        </header>
        <hr className="editorial-divider portfolio-header-rule" />
        <section aria-labelledby="featured-work">
          <h2 id="featured-work" className="editorial-section-heading">
            Featured Work
          </h2>
          <ul className="row g-4 g-lg-5 portfolio-grid" role="list">
            {featured.map((project) => (
              <li key={project.id} className="col-12 col-md-6">
                <PortfolioCard project={project} />
              </li>
            ))}
          </ul>
        </section>
        <section className="portfolio-earlier" aria-labelledby="earlier-work">
          <h2 id="earlier-work" className="editorial-section-heading">
            Earlier Work
          </h2>
          <ul className="portfolio-earlier__list" role="list">
            {earlier.map((project) => (
              <li key={project.id} className="portfolio-earlier__item">
                <Link to={project.slug} className="portfolio-earlier__link">
                  {project.title}
                </Link>
                <p className="portfolio-earlier__desc">{project.description}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </WideLayout>
  );
};

export default PortfolioPage;
export { Head } from 'components/Head';
