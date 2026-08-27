/* Direção sendmass: esta landing mantém apenas a rota pública essencial para reduzir o JavaScript inicial. */
import { Route, Switch } from "wouter";
import Home from "./pages/Home";

function NotFound() {
  return <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "24px", background: "#061225", color: "#f7f5ee", fontFamily: "Manrope, Arial, sans-serif" }}><a href="/" style={{ borderBottom: "1px solid #d8ff68", color: "#d8ff68", fontWeight: 800 }}>Voltar para a sendmass</a></main>;
}

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <Router />
  );
}

export default App;
