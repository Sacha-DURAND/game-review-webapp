import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext'; // <-- L'IMPORT ICI

import Home from './pages/Home';
import Register from './pages/Login/Register';
import Login from './pages/Login/Login';
import Welcome from './pages/Public/Welcome';
import ScrollTop from '../../../hsa-dev/src/components/ScrollTop';

// ==========================================
// route des admins
import AdminLayout from './pages/Admin/AdminLayout';
import AdminDashboard from './pages/Admin/Dashboard/AdminDashboard';
import UsersManagement from './pages/Admin/UsersManagement/UsersManagement';
import Jeux from './pages/Admin/Jeux/Jeux';
import Notes from './pages/Admin/Notes/Notes';
// ==========================================
// ==========================================
// route des users
import UserLayout from './pages/User/UserLayout';
import UserBoard from './pages/User/Dashboard/UserBoard';
import AddReview from './pages/User/Review/AddReview';
import UserProfile from './pages/User/Profile/UserProfile';
// ==========================================

function App() {
  return (
    // On enveloppe TOUT le site avec notre cerveau

      
      <AuthProvider>
        <Router>
          <ScrollTop />
          <div >

            
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register/>} />
                <Route path="/welcome" element={<Welcome />} />

                <Route path="/admin" element={<AdminLayout />}>
                  <Route path="/admin" element={<AdminDashboard/>} />
                  <Route path="/admin/users" element={<UsersManagement/>} />
                  <Route path="/admin/jeux" element={<Jeux/>} />
                  <Route path="/admin/notes" element={<Notes />} />
                </Route>

                <Route path="/user" element={<UserLayout />}>
                  <Route path="/user" element={<UserBoard/>} />
                  <Route path="/user/review" element={<AddReview />} />
                  <Route path="/user/review/:gameId" element={<AddReview />} />  
                  <Route path="/user/profile" element={<UserProfile />} /> 
                
                </Route>
              </Routes>
            </main>
            

          </div>
        </Router>
      </AuthProvider>

  );
}

export default App;

