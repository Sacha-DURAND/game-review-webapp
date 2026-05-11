import { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import DashboardLayout from '../../components/Layout/DashboardLayout'; // Ajuste le chemin si besoin

function AdminLayout() {
    const { user } = useContext(AuthContext);

    // 1. LA VÉRIFICATION DE SÉCURITÉ CENTRALISÉE
    // Si pas connecté OU pas admin, on le renvoie à l'accueil
    if (!user || !user.isAdmin) {
        return <Navigate to="/" replace />;
    }

    // 2. L'AFFICHAGE DU LAYOUT
    return (
        <DashboardLayout user={user}>
            {/* L'Outlet est ta "fenêtre" : c'est ici que React injectera 
                automatiquement AdminDashboard ou Notes selon l'URL ! */}
            <Outlet />
        </DashboardLayout>
    );
}

export default AdminLayout;