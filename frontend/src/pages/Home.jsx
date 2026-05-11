import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext'; 
import DashboardLayout from '../components/Layout/DashboardLayout';
import GameCatalog from '../components/Catalog/GameCatalog'; // Notre nouveau composant universel

function Home() {
    const { user } = useContext(AuthContext);

    return (
        <DashboardLayout user={user}>
            {/* Tout le monde voit le même catalogue, peu importe qui ils sont ! */}
            <GameCatalog />
        </DashboardLayout>
    );
}

export default Home;


