import 'aos/dist/aos.css';
import './App.css';

import AOS from 'aos';
import React, { useEffect } from 'react';

import MotionLazyContainer from './components/animate/MotionLazyContainer';
import ChartStyle from './components/ChartStyle';
import NotiStackProvider from './components/NotiStackProvider';
import { ProgressBarStyle } from './components/ProgressBar';
import RtlLayout from './components/RtlLayout';
import ThemeColorPresets from './components/ThemeColorPresets';
import ThemeLocalization from './components/ThemeLocalization';
import Router from './routes';
import ThemeProvider from './theme';

function App() {
  useEffect(() => {
    AOS.init({
      once: true,
    });
    AOS.refresh();
  }, []);

  return (
    <ThemeProvider>
      <ThemeColorPresets>
        <ThemeLocalization>
          <RtlLayout>
            <NotiStackProvider>
              <MotionLazyContainer>
                <ChartStyle />
                <ProgressBarStyle />
                <Router />
              </MotionLazyContainer>
            </NotiStackProvider>
          </RtlLayout>
        </ThemeLocalization>
      </ThemeColorPresets>
    </ThemeProvider>
  );
}

export default App;
