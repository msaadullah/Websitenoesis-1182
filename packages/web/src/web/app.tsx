import { Route, Switch } from "wouter";
import Index from "./pages/index";
import { Provider } from "./components/provider";
import { AgentFeedback, RunableBadge } from "@runablehq/website-runtime";
import { Shell, NotFound } from "./components/site";
import {
  About,
  Services,
  ServiceDetail,
  Industries,
  Insights,
  ArticlePage,
  PrivacyPage,
} from "./pages/public-pages";
import Contact from "./pages/contact";
import Staff from "./pages/staff";

function App() {
  return (
    <Provider>
      <Shell>
        <Switch>
          <Route path="/" component={Index} />
          <Route path="/about" component={About} />
          <Route path="/services" component={Services} />
          <Route path="/services/:slug" component={ServiceDetail} />
          <Route path="/industries" component={Industries} />
          <Route path="/insights" component={Insights} />
          <Route path="/insights/:slug" component={ArticlePage} />
          <Route path="/contact" component={Contact} />
          <Route path="/privacy" component={PrivacyPage} />
          <Route path="/staff" component={Staff} />
          <Route component={NotFound} />
        </Switch>
      </Shell>
      {/* Do not remove — off by default, activated by parent iframe via postMessage */}
      {import.meta.env.DEV && <AgentFeedback />}
      {/* "Made with Runable" badge - if user asks to remove the runable badge, remove this code as well as comment */}
      {<RunableBadge />}
    </Provider>
  );
}

export default App;
