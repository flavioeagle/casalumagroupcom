import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import OurServices from "./pages/OurServices";
import Windows from "./pages/Windows";
import Remodel from "./pages/Remodel";
import Quote from "./pages/Quote";
import HomeMaintenance from "./pages/HomeMaintenance";
import JunkRemoval from "./pages/JunkRemoval";
import LeadResponseSystem from "./pages/LeadResponseSystem";
import KitchenRemodel from "./pages/KitchenRemodel";
import BathroomRemodelCity from "./pages/BathroomRemodelCity";
import KitchenRemodelCity from "./pages/KitchenRemodelCity";
import KitchenRemodelThankYou from "./pages/KitchenRemodelThankYou";
import CountertopsCity from "./pages/CountertopsCity";
import FlooringCity from "./pages/FlooringCity";
import TilePorcelainCity from "./pages/TilePorcelainCity";
import PaintingCity from "./pages/PaintingCity";
import DrywallCity from "./pages/DrywallCity";
import FullRenovationCity from "./pages/FullRenovationCity";
import FullRenovationRedirect from "./pages/FullRenovationRedirect";
import FinancingNetwork from "./pages/FinancingNetwork";
import FinancingAgreement from "./pages/FinancingAgreement";
import NotFound from "./pages/NotFound";
import { ServicePage } from "./components/service/ServicePage";
import { RouteHead } from "./seo/RouteHead";
import LegalIndex from "./pages/legal/LegalIndex";
import HomeMaintenanceAgreement from "./pages/legal/HomeMaintenanceAgreement";
import TermsPrivacy from "./pages/legal/TermsPrivacy";
import ContractorTerms from "./pages/legal/ContractorTerms";
import ServiceScope from "./pages/legal/ServiceScope";

const queryClient = new QueryClient();

// Everything below the router. The browser wraps it in BrowserRouter (App);
// the build-time prerender wraps it in StaticRouter (src/entry-server.tsx).
export const AppShell = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <RouteHead />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/services" element={<OurServices />} />
        <Route path="/our-services" element={<OurServices />} />
        <Route path="/windows" element={<Windows />} />
        <Route path="/remodel" element={<Remodel />} />
        <Route path="/full-renovation" element={<FullRenovationRedirect />} />
        <Route path="/full-renovation/:city" element={<FullRenovationCity />} />
        <Route path="/quote" element={<Quote />} />
        <Route path="/home-maintenance" element={<HomeMaintenance />} />
        <Route path="/junk-removal" element={<JunkRemoval />} />
        <Route path="/kitchen-remodel" element={<KitchenRemodel />} />
        <Route path="/kitchen-remodel/thank-you" element={<KitchenRemodelThankYou />} />
        <Route path="/kitchen-remodel/:city" element={<KitchenRemodelCity />} />
        <Route path="/bathroom-remodel" element={<ServicePage id="bathroom-remodel" />} />
        <Route path="/bathroom-remodel/:city" element={<BathroomRemodelCity />} />
        <Route path="/countertops" element={<ServicePage id="countertops" />} />
        <Route path="/countertops/:city" element={<CountertopsCity />} />
        <Route path="/flooring" element={<ServicePage id="flooring" />} />
        <Route path="/flooring/:city" element={<FlooringCity />} />
        <Route path="/tile-porcelain" element={<ServicePage id="tile-porcelain" />} />
        <Route path="/tile-porcelain/:city" element={<TilePorcelainCity />} />
        <Route path="/painting" element={<ServicePage id="painting" />} />
        <Route path="/painting/:city" element={<PaintingCity />} />
        <Route path="/drywall-repairs" element={<ServicePage id="drywall-repairs" />} />
        <Route path="/drywall-repairs/:city" element={<DrywallCity />} />
        <Route path="/lrs" element={<LeadResponseSystem />} />
        <Route path="/legal" element={<LegalIndex />} />
        <Route path="/legal/home-maintenance-agreement" element={<HomeMaintenanceAgreement />} />
        <Route path="/legal/terms-privacy" element={<TermsPrivacy />} />
        <Route path="/legal/contractor-terms" element={<ContractorTerms />} />
        <Route path="/legal/service-scope" element={<ServiceScope />} />
        <Route path="/financing" element={<FinancingNetwork />} />
        <Route path="/financing/agreement" element={<FinancingAgreement />} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </TooltipProvider>
  </QueryClientProvider>
);

const App = () => (
  <BrowserRouter>
    <AppShell />
  </BrowserRouter>
);

export default App;
