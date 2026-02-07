import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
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
import KnowledgeBase from "@/pages/knowledge/KnowledgeBase";
import ClientKnowledgeBase from "@/pages/knowledge/ClientKnowledgeBase";
import ClientLabs from "@/pages/dashboard/ClientLabs";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Login} />
      <Route path="/dashboard" component={SpecialistDashboard} />
      <Route path="/crm" component={CRM} />
      <Route path="/diary-review" component={SpecialistDiaryReview} />
      <Route path="/labs" component={LabsList} />
      <Route path="/labs/:id" component={LabDetails} />
      <Route path="/calendar" component={CalendarPage} />
      <Route path="/reports" component={ReportsPage} />
      <Route path="/reports/:id" component={SynopsisReport} />
      <Route path="/reports/final/:id" component={FinalProtocolReport} />
      <Route path="/patients" component={ClientsList} />
      <Route path="/patients/:id" component={ClientDetails} />
      <Route path="/protocols" component={ProtocolBuilder} />
      <Route path="/knowledge" component={KnowledgeBase} />
      
      {/* Client Routes */}
      <Route path="/dashboard/client" component={ClientDashboard} />
      <Route path="/patient-dashboard" component={ClientDashboard} /> 
      <Route path="/dashboard/client/questionnaire" component={QuestionnairePage} />
      <Route path="/dashboard/client/legal" component={LegalPage} />
      <Route path="/dashboard/client/diary" component={FoodDiaryPage} />
      <Route path="/dashboard/client/knowledge" component={ClientKnowledgeBase} />
      <Route path="/dashboard/client/labs" component={ClientLabs} />

      <Route path="/references" component={ReferencesGrid} />
      <Route path="/references/biomarkers" component={BiomarkersReference} />
      <Route path="/references/lab-panels" component={LabPanels} />
      <Route path="/references/supplements" component={ReferenceSupplements} />
      <Route path="/references/lifestyle" component={LifestyleRecommendations} />
      <Route path="/references/diets" component={DietProtocols} />
      <Route path="/settings/profile" component={SpecialistProfile} />
      <Route path="/references/:any" component={ReferencesGrid} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
