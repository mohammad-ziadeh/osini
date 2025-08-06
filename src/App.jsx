import { Outlet } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Nav from "./components/nav";
import "bootstrap/dist/css/bootstrap.min.css";

const queryClient = new QueryClient();

export default function App() {
  return (
    <div>
      <Nav />
      <main>
        <QueryClientProvider client={queryClient}>
          <Outlet />
        </QueryClientProvider>
      </main>
      {/* <Footer /> */}
    </div>
  );
}
