import WideLayout from 'layouts/WideLayout';
import { Breadcrumb } from 'react-bootstrap';
import { PageProps } from 'gatsby';
import resumeFile from 'assets/official-resume.json';
import './resume.scss';

interface WorkItem {
  name?: string;
  position?: string;
  location?: string;
  startDateClean?: string;
  endDateClean?: string;
  highlights?: string[];
}

interface EducationItem {
  institution?: string;
  area?: string;
  studyType?: string;
  startDate?: string;
  endDate?: string;
}

interface SkillCategory {
  name?: string;
  keywords?: string[];
}

interface ProfileItem {
  network?: string;
  url?: string;
}

interface ResumeData {
  basics: {
    name?: string;
    profiles?: ProfileItem[];
    label?: string;
    summary?: string;
    coreStrengths?: string[];
  };
  work?: WorkItem[];
  education?: EducationItem[];
  skills?: SkillCategory[];
}

const resumeData = resumeFile as ResumeData;

const joinDates = (start?: string, end?: string): string =>
  [start, end].filter(Boolean).join(' - ');

const ResumePage: React.FC<PageProps> = () => {
  const { basics } = resumeData;
  const work = resumeData.work ?? [];
  const education = resumeData.education ?? [];
  const linkedInUrl = basics.profiles?.find(
    (profile) => profile.network === 'LinkedIn',
  )?.url;
  const skills = (resumeData.skills ?? []).filter(
    (skill) => skill.name && skill.keywords?.length,
  );

  return (
    <WideLayout>
      <div className="container-wide resume-page">
        {/* Breadcrumb */}
        <Breadcrumb className="resume-breadcrumb">
          <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
          <Breadcrumb.Item active>Résumé</Breadcrumb.Item>
        </Breadcrumb>

        {/* Professional header */}
        <header className="resume-header">
          <h1 className="editorial-display">{basics.name}</h1>
          <p className="editorial-subtitle">{basics.label}</p>
          <p className="editorial-lead">{basics.summary}</p>

          <nav className="resume-links" aria-label="Related links">
            <ul role="list">
              {linkedInUrl && (
                <li>
                  <a href={linkedInUrl}>LinkedIn</a>
                </li>
              )}
              <li>
                <a href="/portfolio">Portfolio</a>
              </li>
            </ul>
          </nav>
        </header>

        <hr className="editorial-divider resume-header-rule" />

        {/* Responsive two-column layout */}
        <div className="row g-4 gx-md-5 resume-columns">
          {/* Left column */}
          <div className="col-12 col-md-8">
            {/* Professional experience */}
            {work.length > 0 && (
              <section className="resume-section">
                <h2 className="editorial-section-heading">
                  Professional Experience
                </h2>

                {work.map((job) => {
                  const dates = joinDates(job.startDateClean, job.endDateClean);

                  const highlights = job.highlights ?? [];

                  return (
                    <article
                      key={`${job.name}-${job.startDateClean}`}
                      className="resume-job"
                    >
                      <h3 className="editorial-content-heading">
                        {job.position}
                      </h3>

                      <div className="resume-job__meta">
                        <div className="resume-job__org">
                          <h4 className="resume-job__company">{job.name}</h4>
                          {job.location && (
                            <p className="editorial-metadata resume-job__location">
                              {job.location}
                            </p>
                          )}
                        </div>
                        {dates && (
                          <p className="editorial-metadata resume-job__dates">
                            {dates}
                          </p>
                        )}
                      </div>

                      {highlights.length > 0 && (
                        <ul className="resume-job__highlights">
                          {highlights.map((highlight, index) => (
                            <li key={index}>{highlight}</li>
                          ))}
                        </ul>
                      )}
                    </article>
                  );
                })}
              </section>
            )}
          </div>

          {/* Right column */}
          <aside className="col-12 col-md-4 resume-sidebar">
            {/* Core strengths */}
            {!!basics.coreStrengths?.length && (
              <section className="resume-section">
                <h2 className="editorial-section-heading">Core Strengths</h2>

                <ul className="resume-plain-list" role="list">
                  {basics.coreStrengths.map((coreStrength) => (
                    <li key={coreStrength}>{coreStrength}</li>
                  ))}
                </ul>
              </section>
            )}

            {/* Tools and technologies */}
            {skills.length > 0 && (
              <section className="resume-section resume-tools">
                <h2 className="editorial-section-heading">
                  Tools &amp; Technologies
                </h2>

                {skills.map((skill) => (
                  <div key={skill.name} className="resume-group">
                    <h3 className="editorial-content-heading editorial-content-heading--small">
                      {skill.name}
                    </h3>
                    <p>{skill.keywords?.join(', ')}</p>
                  </div>
                ))}
              </section>
            )}

            {/* Education */}
            {education.length > 0 && (
              <section className="resume-section">
                <h2 className="editorial-section-heading">Education</h2>

                {education.map((item, index) => {
                  const credential = [item.studyType, item.area]
                    .filter(Boolean)
                    .join(', ');

                  return (
                    <div key={index} className="resume-group">
                      <h3 className="editorial-content-heading editorial-content-heading--small">
                        {item.institution}
                      </h3>

                      {credential && <p>{credential}</p>}
                    </div>
                  );
                })}
              </section>
            )}
          </aside>
        </div>
      </div>
    </WideLayout>
  );
};

export default ResumePage;
export { Head } from 'components/Head';
