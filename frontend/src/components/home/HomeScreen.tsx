import HomeNavbar from "./HomeNavbar";
import HeroSection from "./HeroSection";
import FeaturesSection from "./features/FeaturesSection";
import HowItWorksSection from "./how-it-works/HowItWorksSection";
import AccountSection from "./account/AccountSection";
import HomeFooter from "./HomeFooter";


export default function HomeScreen() {
    return (
        <main className="min-h-screen">
            <HomeNavbar />
            <HeroSection />
            <FeaturesSection />
            <HowItWorksSection />
            <AccountSection />
            <HomeFooter />
        </main>
    );
}