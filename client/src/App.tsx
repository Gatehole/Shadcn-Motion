import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import { DashboardLayout } from "@/components/dashboard-layout";
import DashboardOverview from "@/pages/dashboard/overview";
import CardsPage from "@/pages/dashboard/cards";
import TransactionsPage from "@/pages/dashboard/transactions";
import TopUpPage from "@/pages/dashboard/topup";
import SettingsPage from "@/pages/dashboard/settings";

function DashboardRoutes() {
  return (
    <DashboardLayout>
      <Switch>
        <Route path="/dashboard" component={DashboardOverview} />
        <Route path="/dashboard/cards" component={CardsPage} />
        <Route path="/dashboard/transactions" component={TransactionsPage} />
        <Route path="/dashboard/topup" component={TopUpPage} />
        <Route path="/dashboard/settings" component={SettingsPage} />
      </Switch>
    </DashboardLayout>
  );
}

function Router() {
  const [location] = useLocation();
  
  if (location.startsWith("/dashboard")) {
    return <DashboardRoutes />;
  }
  
  return (
    <Switch>
      <Route path="/" component={Home} />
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
