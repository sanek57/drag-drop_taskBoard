import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import AppDradDrop from './simple_App.jsx';
import AppTaskBoard from './task-board_App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <AppDradDrop /> */}
    <AppTaskBoard />
  </StrictMode>
);
