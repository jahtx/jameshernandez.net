import WideTopBanner from 'components/WideTopBanner';
import { AdvancedThemeProvider } from 'wrappers/AdvancedThemeContext';
import WideFooter from './WideFooter';
import 'styles/index.scss';
import './WideLayout.scss';

type WideLayoutProps = {
  children?: React.ReactNode;
};

const WideLayout = ({ children }: WideLayoutProps): JSX.Element => {
  return (
    <AdvancedThemeProvider>
      <div className="outermostWrapper d-flex flex-column p-0">
        <WideTopBanner />
        <div className="mainChildrenArea">{children}</div>
        <WideFooter />
      </div>
    </AdvancedThemeProvider>
  );
};

export default WideLayout;
