import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import AddLead from "./pages/AddLead";
import Leads from "./pages/Leads";

import Navbar from "./components/Navbar";


function App(){

  return(

    <>

      <Navbar>


      </Navbar>


      <Routes>

        <Route
          path="/"
          element={<Dashboard />}
        />


        <Route
          path="/add-lead"
          element={<AddLead />}
        />


        <Route
          path="/leads"
          element={<Leads />}
        />


      </Routes>


    </>

  );

}


export default App;