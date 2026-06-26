import { Link } from "react-router-dom";


function Navbar(){

  return(

    <div
      style={{
        background:"#2563eb",
        color:"white",
        padding:"15px 30px",
        display:"flex",
        justifyContent:"space-between",
        alignItems:"center"
      }}
    >


      <h2 style={{margin:0}}>
        LeadFlow CRM
      </h2>



      <div>

        <Link
          to="/"
          style={{
            color:"white",
            textDecoration:"none",
            marginRight:"20px"
          }}
        >
          Dashboard
        </Link>



        <Link
          to="/leads"
          style={{
            color:"white",
            textDecoration:"none",
            marginRight:"20px"
          }}
        >
          Leads
        </Link>



        <Link
          to="/add-lead"
          style={{
            color:"white",
            textDecoration:"none"
          }}
        >
          Add Lead
        </Link>


      </div>


    </div>

  );

}


export default Navbar;