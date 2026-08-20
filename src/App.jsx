import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router";
import Layout from "./components/layout";
import CartContextProvider from "./context/cartContextProvider";
import Loading from "./components/loading/loading";

// Static import o'rniga React.lazy ishlatamiz
const Home = lazy(() => import("./pages/Home/home"));
const ProductInner = lazy(() => import("./pages/Product"));
const Cart = lazy(() => import("./pages/Cart"));
const NotFound = lazy(() => import("./components/loading/notFound"));

function App() {
  return (
    <Layout>
      <CartContextProvider>
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductInner />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </CartContextProvider>
    </Layout>
  );
}

export default App;