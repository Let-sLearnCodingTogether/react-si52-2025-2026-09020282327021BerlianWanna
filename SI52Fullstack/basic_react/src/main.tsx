import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css';
// import App from './App.tsx'
// import BasicComponent from './BasicComponent.tsx'
import StateCounter from './components/ui/StateCounter.tsx';
createRoot(document.getElementById('root')!).render(
  <StrictMode>
   <StateCounter/>
  </StrictMode>,
)
