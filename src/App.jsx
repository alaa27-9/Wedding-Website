import WeddingShop from "./pages/WeddingShop.jsx";
import Login from "./pages/Login.jsx";

function App() {
    if (window.location.pathname === "/login") {
        return <Login />;
    }

    return (
        <WeddingShop />
    );
}

export default App;
