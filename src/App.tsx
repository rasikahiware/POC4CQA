// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css';
import GraphSpreadsheet from './Components/GraphSpreadsheet.tsx';
// import BrowserMarketShare from './Components/charts.tsx';  

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <GraphSpreadsheet />  
      {/* <BrowserMarketShare />   */}
    </div>
  );
}
export default App;