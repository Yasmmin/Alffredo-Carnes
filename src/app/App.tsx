import { useCart } from "@/features/cart/hooks/useCart";
import { useScrollReveal } from "@/shared/hooks/useScrollReveal";
import { RouterContext, useRouterState } from "./routes/useRouter";
import { AppLayout } from "./layout/AppLayout";
import { AppRouter } from "./routes/Router";
import "./styles/globals.css";

export function App() {
  const routerState = useRouterState();
  const { cart, setCart, addToCart, cartCount } = useCart();

  // Ativa as animações de scroll reveal quando a rota ou carrinho mudam
  useScrollReveal(routerState.pathname);

  return (
    <RouterContext.Provider value={routerState}>
      <AppLayout cartCount={cartCount}>
        <AppRouter
          pathname={routerState.pathname}
          cart={cart}
          setCart={setCart}
          onAddToCart={addToCart}
        />
      </AppLayout>
    </RouterContext.Provider>
  );
}

export default App;
