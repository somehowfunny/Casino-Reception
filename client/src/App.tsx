import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { GlobalSearch } from "@/components/global-search";
import Reception from "@/pages/reception";
import GuestPage from "@/pages/guest-page";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Reception} />
      <Route path="/guest/:id" component={GuestPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <GlobalSearch />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
