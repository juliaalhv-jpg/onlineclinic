import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Login from "@/pages/auth/Login";
import SpecialistDashboard from "@/pages/dashboard/SpecialistDashboard";
import PatientsList from "@/pages/patients/PatientsList";
import PatientDetails from "@/pages/patients/PatientDetails";
import ProtocolBuilder from "@/pages/protocols/ProtocolBuilder";
import PatientDashboard from "@/pages/dashboard/PatientDashboard";
import ReferencesGrid from "@/pages/references/ReferencesGrid";
import ReferenceSupplements from "@/pages/references/Supplements";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Login} />
      <Route path="/dashboard" component={SpecialistDashboard} />
      <Route path="/patients" component={PatientsList} />
      <Route path="/patients/:id" component={PatientDetails} />
      <Route path="/protocols" component={ProtocolBuilder} />
      <Route path="/patient-dashboard" component={PatientDashboard} />
      <Route path="/references" component={ReferencesGrid} />
      <Route path="/references/supplements" component={ReferenceSupplements} />
      {/* Fallback routes for other references to show the grid */}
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
