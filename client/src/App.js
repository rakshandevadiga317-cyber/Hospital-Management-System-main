import './css/App.css';
import HomePage from './HomePage';
import { UserContextProvider } from './Context/UserContext';
import { LanguageProvider } from './Context/LanguageContext';

function App() {
  return (
    <div className="App">
      <UserContextProvider>
        <LanguageProvider>
          <HomePage />
        </LanguageProvider>
      </UserContextProvider>
    </div>
  );
}

export default App;
