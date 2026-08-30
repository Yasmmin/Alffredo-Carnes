import { useCart } from "@/features/cart/hooks/useCart";
import { RouterContext, useRouterState } from "./routes/useRouter";
import { AppLayout } from "./layout/AppLayout";
import { AppRouter } from "./routes/Router";
import "./styles/globals.css";

export function App() {
  const routerState = useRouterState();
  const { cart, setCart, addToCart, cartCount } = useCart();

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
