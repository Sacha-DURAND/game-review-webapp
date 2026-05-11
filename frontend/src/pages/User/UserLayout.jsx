import { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import DashboardLayout from '../../components/Layout/DashboardLayout'; // Ajuste le chemin si besoin

function UserLayout() {
    const { user } = useContext(AuthContext);

    // 1. LA VÉRIFICATION DE SÉCURITÉ CENTRALISÉE
    // Si pas connecté on le renvoie à l'accueil
    if (!user) {
        return <Navigate to="/" replace />;
    }

    // 2. L'AFFICHAGE DU LAYOUT
    return (
        <DashboardLayout user={user}>
            <Outlet />
        </DashboardLayout>
    );
}

export default UserLayout;