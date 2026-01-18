import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './styles/globals.css';

// Páginas (serão criadas nos próximos prompts)
const Dashboard = () => (
  <div className="container px-4 md:px-6 lg:px-8 py-8">
    <h1>Dashboard</h1>
    <p>Conteúdo do Dashboard será implementado nos próximos prompts.</p>
  </div>
);

const Cards = () => (
  <div className="container px-4 md:px-6 lg:px-8 py-8">
    <h1>Cartões</h1>
    <p>Conteúdo de Cartões será implementado nos próximos prompts.</p>
  </div>
);

const Transactions = () => (
  <div className="container px-4 md:px-6 lg:px-8 py-8">
    <h1>Transações</h1>
    <p>Conteúdo de Transações será implementado nos próximos prompts.</p>
  </div>
);

const Profile = () => (
  <div className="container px-4 md:px-6 lg:px-8 py-8">
    <h1>Perfil</h1>
    <p>Conteúdo de Perfil será implementado nos próximos prompts.</p>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/cards" element={<Cards />} />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
