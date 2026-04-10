import { Switch, Route, Redirect, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/hooks/use-auth";
import { Loader2 } from "lucide-react";
import NotFound from "@/pages/not-found";
import Login from "@/pages/auth/Login";
import SpecialistDashboard from "@/pages/dashboard/SpecialistDashboard";
import ClientsList from "@/pages/patients/ClientsList";
import ClientDetails from "@/pages/patients/ClientDetails";
import ProtocolBuilder from "@/pages/protocols/ProtocolBuilder";
import ClientDashboard from "@/pages/dashboard/PatientDashboard";
import ReferencesGrid from "@/pages/references/ReferencesGrid";
import ReferenceSupplements from "@/pages/references/Supplements";
import SpecialistProfile from "@/pages/settings/SpecialistProfile";
import Settings from "@/pages/settings/Settings";
import CRM from "@/pages/crm/CRM";
import CalendarPage from "@/pages/calendar/Calendar";
import QuestionnairePage from "@/pages/questionnaire/QuestionnairePage";
import LegalPage from "@/pages/legal/LegalPage";
import FoodDiaryPage from "@/pages/diary/FoodDiaryPage";
import SpecialistDiaryReview from "@/pages/diary/SpecialistDiaryReview";
import ReportsPage from "@/pages/reports/ReportsPage";
import SynopsisReport from "@/pages/reports/SynopsisReport";
import FinalProtocolReport from "@/pages/reports/FinalProtocolReport";
import LabsList from "@/pages/labs/LabsList";
import LabDetails from "@/pages/labs/LabDetails";

import BiomarkersReference from "@/pages/references/Biomarkers";
import LabPanels from "@/pages/references/LabPanels";
import LifestyleRecommendations from "@/pages/references/LifestyleRecommendations";
import DietProtocols from "@/pages/references/DietProtocols";
import ServicesReference from "@/pages/references/Services";
import KnowledgeBase from "@/pages/knowledge/KnowledgeBase";
import ClientKnowledgeBase from "@/pages/knowledge/ClientKnowledgeBase";
import ClientLabs from "@/pages/dashboard/ClientLabs";

function ProtectedRoute({ component: Component, ...rest }: { component: React.ComponentType<any>; [key: string]: any }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#0E8C8C]" />
      </div>
    );
  }

  if (!user) {
    return <Redirect to="/" />;
  }

  return <Component {...rest} />;
}

function AuthRoute({ component: Component }: { component: React.ComponentType }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#0E8C8C]" />
      </div>
    );
  }

  if (user) {
    if (user.role === "patient") {
      return <Redirect to="/dashboard/client" />;
    }
    return <Redirect to="/dashboard" />;
  }

  return <Component />;
}

function Router() {
  return (
    <Switch>
      <Route path="/">{() => <AuthRoute component={Login} />}</Route>

      <Route path="/dashboard">{() => <ProtectedRoute component={SpecialistDashboard} />}</Route>
      <Route path="/crm">{() => <ProtectedRoute component={CRM} />}</Route>
      <Route path="/diary-review">{() => <ProtectedRoute component={SpecialistDiaryReview} />}</Route>
      <Route path="/labs">{() => <ProtectedRoute component={LabsList} />}</Route>
      <Route path="/labs/:id">{(params) => <ProtectedRoute component={LabDetails} params={params} />}</Route>
      <Route path="/calendar">{() => <ProtectedRoute component={CalendarPage} />}</Route>
      <Route path="/reports">{() => <ProtectedRoute component={ReportsPage} />}</Route>
      <Route path="/reports/:id">{(params) => <ProtectedRoute component={SynopsisReport} params={params} />}</Route>
      <Route path="/reports/final/:id">{(params) => <ProtectedRoute component={FinalProtocolReport} params={params} />}</Route>
      <Route path="/patients">{() => <ProtectedRoute component={ClientsList} />}</Route>
      <Route path="/patients/:id">{(params) => <ProtectedRoute component={ClientDetails} params={params} />}</Route>
      <Route path="/protocols">{() => <ProtectedRoute component={ProtocolBuilder} />}</Route>
      <Route path="/knowledge">{() => <ProtectedRoute component={KnowledgeBase} />}</Route>

      <Route path="/dashboard/client">{() => <ProtectedRoute component={ClientDashboard} />}</Route>
      <Route path="/patient-dashboard">{() => <ProtectedRoute component={ClientDashboard} />}</Route>
      <Route path="/dashboard/client/questionnaire">{() => <ProtectedRoute component={QuestionnairePage} />}</Route>
      <Route path="/dashboard/client/legal">{() => <ProtectedRoute component={LegalPage} />}</Route>
      <Route path="/dashboard/client/diary">{() => <ProtectedRoute component={FoodDiaryPage} />}</Route>
      <Route path="/dashboard/client/knowledge">{() => <ProtectedRoute component={ClientKnowledgeBase} />}</Route>
      <Route path="/dashboard/client/labs">{() => <ProtectedRoute component={ClientLabs} />}</Route>

      <Route path="/references">{() => <ProtectedRoute component={ReferencesGrid} />}</Route>
      <Route path="/references/biomarkers">{() => <ProtectedRoute component={BiomarkersReference} />}</Route>
      <Route path="/references/lab-panels">{() => <ProtectedRoute component={LabPanels} />}</Route>
      <Route path="/references/supplements">{() => <ProtectedRoute component={ReferenceSupplements} />}</Route>
      <Route path="/references/lifestyle">{() => <ProtectedRoute component={LifestyleRecommendations} />}</Route>
      <Route path="/references/diets">{() => <ProtectedRoute component={DietProtocols} />}</Route>
      <Route path="/references/services">{() => <ProtectedRoute component={ServicesReference} />}</Route>
      <Route path="/settings/profile">{() => <ProtectedRoute component={SpecialistProfile} />}</Route>
      <Route path="/settings">{() => <ProtectedRoute component={Settings} />}</Route>
      <Route path="/references/:any">{() => <ProtectedRoute component={ReferencesGrid} />}</Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
