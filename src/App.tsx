import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MainLayout } from "./components/Layout/MainLayout";
import { ProtectedRoute } from "./components/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import DentistDashboard from "./pages/DentistDashboard";
import Pacientes from "./pages/Pacientes";
import FichaPaciente from "./pages/FichaPaciente";
import Agenda from "./pages/Agenda";
import Orcamento from "./pages/Orcamento";
import Prontuario from "./pages/Prontuario";
import ProntuarioNovo from "./pages/ProntuarioNovo";
import Dentistas from "./pages/Dentistas";
import Financeiro from "./pages/Financeiro";
import Fechamento from "./pages/Fechamento";
import Users from "./pages/Users";
import Auth from "./pages/Auth";
import NotFound from "./pages/NotFound";
import SecretaryDashboard from "./pages/SecretaryDashboard";
import FinanceiroLancamento from "./pages/FinanceiroLancamento";
import Backups from "./pages/Backups";
import Profile from "./pages/Profile";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/auth" element={<Auth />} />
          <Route path="/" element={
            <ProtectedRoute requiredRole="admin">
              <MainLayout>
                <Dashboard />
              </MainLayout>
            </ProtectedRoute>
          } />
          <Route path="/dentist-dashboard" element={
            <ProtectedRoute requiredRole="dentista">
              <MainLayout>
                <DentistDashboard />
              </MainLayout>
            </ProtectedRoute>
          } />
          <Route path="/secretary-dashboard" element={
            <ProtectedRoute requiredRole="secretaria">
              <MainLayout>
                <SecretaryDashboard />
              </MainLayout>
            </ProtectedRoute>
          } />
          <Route path="/pacientes" element={
            <ProtectedRoute>
              <MainLayout>
                <Pacientes />
              </MainLayout>
            </ProtectedRoute>
          } />
          <Route path="/paciente/:id" element={
            <ProtectedRoute>
              <MainLayout>
                <FichaPaciente />
              </MainLayout>
            </ProtectedRoute>
          } />
          <Route path="/agenda" element={
            <ProtectedRoute>
              <MainLayout>
                <Agenda />
              </MainLayout>
            </ProtectedRoute>
          } />
          <Route path="/orcamento" element={
            <ProtectedRoute>
              <MainLayout>
                <Orcamento />
              </MainLayout>
            </ProtectedRoute>
          } />
          <Route path="/financeiro-lancamento" element={
            <ProtectedRoute requiredRole="secretaria">
              <MainLayout>
                <FinanceiroLancamento />
              </MainLayout>
            </ProtectedRoute>
          } />
          <Route path="/prontuario-antigo" element={
            <ProtectedRoute>
              <MainLayout>
                <Prontuario />
              </MainLayout>
            </ProtectedRoute>
          } />
          <Route path="/prontuario" element={
            <ProtectedRoute>
              <MainLayout>
                <ProntuarioNovo />
              </MainLayout>
            </ProtectedRoute>
          } />
          <Route path="/dentistas" element={
            <ProtectedRoute requiredRole="admin">
              <MainLayout>
                <Dentistas />
              </MainLayout>
            </ProtectedRoute>
          } />
          <Route path="/financeiro" element={
            <ProtectedRoute requiredRole="admin">
              <MainLayout>
                <Financeiro />
              </MainLayout>
            </ProtectedRoute>
          } />
          <Route path="/fechamento" element={
            <ProtectedRoute requiredRole="admin">
              <MainLayout>
                <Fechamento />
              </MainLayout>
            </ProtectedRoute>
          } />
          <Route path="/backups" element={
            <ProtectedRoute requiredRole="admin" adminOnly>
              <MainLayout>
                <Backups />
              </MainLayout>
            </ProtectedRoute>
          } />
          <Route path="/usuarios" element={
            <ProtectedRoute requiredRole="admin" adminOnly>
              <MainLayout>
                <Users />
              </MainLayout>
            </ProtectedRoute>
          } />
          <Route path="/perfil" element={
            <ProtectedRoute>
              <MainLayout>
                <Profile />
              </MainLayout>
            </ProtectedRoute>
          } />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
