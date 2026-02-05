import { useRoutes } from "raviger";
import Connexion from "./Connexion/Connexion";
import { FirstConnexion } from "./FirstConnexion/FirstConnexion";

export function App() {
  const route = useRoutes({
    "/": () => <Connexion />,
    "/FirstConnexion": () => FirstConnexion,
    "/home": () => <Home />,
  });
  return <main>{route}</main>;
}
