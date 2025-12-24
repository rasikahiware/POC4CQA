import './App.css';
import GraphSpreadsheet from './Components/Spreadsheet/GraphSpreadsheet.tsx';
// import BrowserMarketShare from './Components/Spreadsheet/charts.tsx';  

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <GraphSpreadsheet />  
      {/* <BrowserMarketShare />   */}
    </div>
  );
}
export default App;