import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import AppRouter from './routes/AppRouter';
import Header from './components/common/Header';
import Footer from './components/common/Footer';

function App() {
  console.log('App 컴포넌트가 렌더링되었습니다.');
  
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen flex flex-col bg-gray-100"> 
          <Header />
          <main className="flex-1">
            <AppRouter />
          </main>
          <Footer />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;