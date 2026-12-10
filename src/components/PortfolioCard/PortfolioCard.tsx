import { Link } from 'gatsby';
import type { PortfolioProject } from 'assets/portfolio-projects';
import './PortfolioCard.scss';

interface PortfolioCardProps {
  project: PortfolioProject;
}

const PortfolioCard: React.FC<PortfolioCardProps> = ({ project }) => {
  const { title, company, period, description, slug, thumbnail, categories } =
    project;
  const meta = [company, period].filter(Boolean).join(' · ');
  return (
    <Link to={slug} className="portfolio-card">
      {thumbnail && (
        <img
          className="portfolio-card__thumb"
          src={thumbnail}
          alt=""
          width={320}
          height={190}
          loading="lazy"
          decoding="async"
        />
      )}
      <span className="portfolio-card__body">
        <span className="portfolio-card__meta editorial-metadata">{meta}</span>
        <span className="portfolio-card__title editorial-content-heading">
          {title}
        </span>
        <span className="portfolio-card__description">{description}</span>
        <span className="portfolio-card__categories editorial-metadata">
          {categories.join(' · ')}
        </span>
      </span>
    </Link>
  );
};

export default PortfolioCard;
