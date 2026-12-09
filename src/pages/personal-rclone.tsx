import type { HeadFC } from 'gatsby';
import MainLayout from 'layouts/MainLayout';
import { Breadcrumb } from 'react-bootstrap';

const description =
  'Personal Rclone is a private desktop application used exclusively by its owner to synchronize and back up personal files between local computers and Google Drive.';

const PersonalRclonePage = (): JSX.Element => {
  return (
    <MainLayout>
      <div className="homemade-container-sm mx-auto d-flex flex-column align-items-center">
        <div className="inner-container">
          <Breadcrumb>
            <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
            <Breadcrumb.Item active>Personal Rclone</Breadcrumb.Item>
          </Breadcrumb>
          <hr className="m-0" />
          <h1 className="pt-4">Personal Rclone</h1>
          <p>{description}</p>

          <section className="my-4" aria-labelledby="privacy-policy">
            <h2 id="privacy-policy">Privacy Policy</h2>
            <ul>
              <li>
                Google Drive access is used exclusively for personal file
                synchronization and backup.
              </li>
              <li>The application is not distributed to other users.</li>
              <li>OAuth credentials are stored locally.</li>
              <li>
                The application does not sell or disclose personal data to third
                parties.
              </li>
            </ul>
          </section>
        </div>
      </div>
    </MainLayout>
  );
};

export default PersonalRclonePage;

export const Head: HeadFC = () => (
  <>
    <meta charSet="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content={description} />
    <link rel="stylesheet" href="/bootstrap.min.css" />
    <title>Personal Rclone | James Hernandez</title>
  </>
);
