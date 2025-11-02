import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Home from "./pages/Home";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Desentupimento from "./pages/Desentupimento";
import Emergencia from "./pages/Emergencia";
import Instalacao from "./pages/Instalacao";
import Orcamento from "./pages/Orcamento";
import Vagas from "./pages/Vagas";
import Eletricista from "./pages/Eletricista";
import CurtoCircuito from "./pages/CurtoCircuito";
import EmergenciaEletrica from "./pages/EmergenciaEletrica";
import InstalacaoEletrica from "./pages/InstalacaoEletrica";
import OrcamentoEletrico from "./pages/OrcamentoEletrico";
import VagasEletricista from "./pages/VagasEletricista";
import Pedreiro from "./pages/Pedreiro";
import OrcamentoPedreiro from "./pages/OrcamentoPedreiro";
import ConstrucaoMuro from "./pages/ConstrucaoMuro";
import Reformas from "./pages/Reformas";
import VagasPedreiro from "./pages/VagasPedreiro";
import Telhados from "./pages/Telhados";
import OrcamentoTelhado from "./pages/OrcamentoTelhado";
import ConsertoTelhado from "./pages/ConsertoTelhado";
import TelhadoPredial from "./pages/TelhadoPredial";
import TelhadoResidencial from "./pages/TelhadoResidencial";
import MaridoAluguel from "./pages/MaridoAluguel";
import Pintor from "./pages/Pintor";
import OrcamentoPintura from "./pages/OrcamentoPintura";
import AgendarAvaliacao from "./pages/AgendarAvaliacao";
import PinturaPredial from "./pages/PinturaPredial";
import PinturaResidencial from "./pages/PinturaResidencial";
import ConsertoTelhados from "./pages/ConsertoTelhados";
import EncanadorCamboriu from "./pages/EncanadorCamboriu";
import EletricistaCamboriu from "./pages/EletricistaCamboriu";
import PedreiroCamboriu from "./pages/PedreiroCamboriu";
import PintorCamboriu from "./pages/PintorCamboriu";
import ConsertoTelhadosCamboriu from "./pages/ConsertoTelhadosCamboriu";
import MaridoAluguelCamboriu from "./pages/MaridoAluguelCamboriu";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/encanador-em-balneario-camboriu" element={<Index />} />
            <Route path="/desentupimento" element={<Desentupimento />} />
            <Route path="/emergencia" element={<Emergencia />} />
            <Route path="/instalacao" element={<Instalacao />} />
            <Route path="/orcamento" element={<Orcamento />} />
            <Route path="/vagas-de-emprego-para-encanador" element={<Vagas />} />
            <Route path="/eletricista-em-balneario-camboriu" element={<Eletricista />} />
            <Route path="/eletricista-em-balneario-camboriu/curto-circuito" element={<CurtoCircuito />} />
            <Route path="/eletricista-em-balneario-camboriu/emergencia" element={<EmergenciaEletrica />} />
            <Route path="/eletricista-em-balneario-camboriu/instalacao" element={<InstalacaoEletrica />} />
            <Route path="/eletricista-em-balneario-camboriu/orcamento" element={<OrcamentoEletrico />} />
            <Route path="/eletricista-em-balneario-camboriu/vagas-de-emprego-para-eletricista" element={<VagasEletricista />} />
            <Route path="/pedreiro-em-balneario-camboriu" element={<Pedreiro />} />
            <Route path="/pedreiro-em-balneario-camboriu/orcamento" element={<OrcamentoPedreiro />} />
            <Route path="/pedreiro-em-balneario-camboriu/construcao-de-muro" element={<ConstrucaoMuro />} />
            <Route path="/pedreiro-em-balneario-camboriu/reformas" element={<Reformas />} />
            <Route path="/pedreiro-em-balneario-camboriu/vagas-de-pedreiro" element={<VagasPedreiro />} />
            <Route path="/empresa-de-telhados-em-balneario-camboriu" element={<Telhados />} />
            <Route path="/empresa-de-telhados-em-balneario-camboriu/orcamento-de-telhado" element={<OrcamentoTelhado />} />
            <Route path="/empresa-de-telhados-em-balneario-camboriu/conserto-de-telhado" element={<ConsertoTelhado />} />
            <Route path="/empresa-de-telhados-em-balneario-camboriu/consereto-de-telhado" element={<ConsertoTelhado />} />
            <Route path="/empresa-de-telhados-em-balneario-camboriu/telhado-predial" element={<TelhadoPredial />} />
            <Route path="/empresa-de-telhados-em-balneario-camboriu/telhado-residencial" element={<TelhadoResidencial />} />
            <Route path="/marido-de-aluguel-em-balneario-camboriu" element={<MaridoAluguel />} />
            <Route path="/pintor-em-balneario-camboriu" element={<Pintor />} />
            <Route path="/pintor-em-balneario-camboriu/orcamento-de-pintura" element={<OrcamentoPintura />} />
            <Route path="/pintor-em-balneario-camboriu/agendar-avaliacao" element={<AgendarAvaliacao />} />
            <Route path="/pintor-em-balneario-camboriu/pintura-predial" element={<PinturaPredial />} />
            <Route path="/pintor-em-balneario-camboriu/pintura-residencial" element={<PinturaResidencial />} />
            <Route path="/conserto-de-telhados-em-balneario-camboriu" element={<ConsertoTelhados />} />
            {/* Rotas para Camboriú */}
            <Route path="/encanador-em-camboriu" element={<EncanadorCamboriu />} />
            <Route path="/eletricista-em-camboriu" element={<EletricistaCamboriu />} />
            <Route path="/pedreiro-em-camboriu" element={<PedreiroCamboriu />} />
            <Route path="/pintor-em-camboriu" element={<PintorCamboriu />} />
            <Route path="/conserto-de-telhados-em-camboriu" element={<ConsertoTelhadosCamboriu />} />
            <Route path="/marido-de-aluguel-em-camboriu" element={<MaridoAluguelCamboriu />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
