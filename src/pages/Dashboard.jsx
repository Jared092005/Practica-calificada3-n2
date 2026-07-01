import AppPreferences from "../components/AppPreferences.jsx";
import Cards from "../components/Cards.jsx";
import CardsDesktop from "../components/CardsDesktop.jsx";
import Footer from "../components/Footer.jsx";
import Header from "../components/Header.jsx";
import ProfileSettings from "../components/ProfileSettings.jsx";

function Dashboard() {
  return (
    <div>
      <Header />
      <main className="px-8 grid grid-cols-1 gap-4 lg:grid-cols-2 mt-6">
        <ProfileSettings />
        <AppPreferences />
      </main>
      <section className="px-8 mt-4">
        <Cards />
        <CardsDesktop />
      </section>
      <footer className="mt-6">
        <Footer />
      </footer>
    </div>
  );
}

export default Dashboard;
