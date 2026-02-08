import React from 'react';
import AppRouter from './router';
import { AudioProvider } from './contexts/AudioContext';
import { CameraProvider } from './contexts/CameraContext';
import { FormProvider } from './contexts/FormContext';
import AudioControl from './components/common/AudioControl';
import './styles/global.css';

function App() {
  return (
    <AudioProvider>
      <CameraProvider>
        <FormProvider>
          <AppRouter />
          <AudioControl />
        </FormProvider>
      </CameraProvider>
    </AudioProvider>
  );
}

export default App;
