
import { useState } from "react";
import TrafficMap from "./pages/TrafficMap";
import MainLayout from "./components/layout/MainLayout";
import Overview from "./pages/Overview";

function App() {
  const [activePage, setActivePage] = useState("Overview");

  return (
    <MainLayout
      activePage={activePage}
      onNavigate={setActivePage}
    >
     {activePage === "Overview" && <Overview />}

    {activePage === "Traffic Map" && <TrafficMap />}

    {activePage !== "Overview" &&
      activePage !== "Traffic Map" && (
        <div className="coming-soon">
          <h2>{activePage}</h2>
          <p>This section is under development.</p>
        </div>
      )}
    </MainLayout>
  );
}

export default App;
