export default function Home() {
    return (
        <div className="card">
            <h2 style={{marginTop: 0}}>TMS Dashboard</h2>
            <p>
                Bienvenue sur ton tableau de bord. Utilise le menu en haut pour gérer :
            </p>
            <ul>
                <li><b>Missions</b> (Fleet)</li>
                <li><b>Drivers</b> (Transport)</li>
                <li><b>Vehicles</b> (Transport)</li>
            </ul>

            <p className="small" style={{opacity: 0.85, marginBottom: 0}}>
                Astuce : si une page affiche une erreur, clique sur <b>Rafraîchir</b> après avoir relancé le Gateway.
            </p>
        </div>
    );
}
