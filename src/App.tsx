import { Layout } from './components/Layout';
import { Hero } from './components/Hero';
import { FeaturedCakes } from './components/FeaturedCakes';
import { HowOrderingWorks } from './components/HowOrderingWorks';
import { SplashScreen } from './components/SplashScreen';
import { MenuPage } from './pages/MenuPage';
import { CustomOrderPage } from './pages/CustomOrderPage';
import { ContactPage } from './pages/ContactPage';
import { useCurrentRoute } from './utils/navigation';

export function App() {
  const route = useCurrentRoute();

  return (
    <Layout>
      <SplashScreen />
      {route === '/' && (
        <>
          <Hero />
          <FeaturedCakes />
          <HowOrderingWorks />
        </>
      )}
      {route === '/menu' && <MenuPage />}
      {route === '/custom-order' && <CustomOrderPage />}
      {route === '/contact' && <ContactPage />}
    </Layout>
  );
}

export default App;
