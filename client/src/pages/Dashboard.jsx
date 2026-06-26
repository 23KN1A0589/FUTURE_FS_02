import { Link } from "react-router-dom";
import { useEffect, useState } from "react";


function Dashboard() {


  const [leads,setLeads] = useState([]);



  useEffect(()=>{

    fetch("http://localhost:5000/api/leads")
    .then(res=>res.json())
    .then(data=>setLeads(data))
    .catch(err=>console.log(err));

  },[]);



  const totalLeads = leads.length;

  const convertedLeads = leads.filter(
    lead=>lead.status==="Converted"
  ).length;


  const pendingLeads = leads.filter(
    lead=>lead.status==="Pending"
  ).length;



  return (

    <div style={{
      padding:"30px",
      background:"#f8fafc",
      minHeight:"100vh"
    }}>


      <h1>
        LeadFlow CRM Dashboard
      </h1>



      <div style={{
        display:"flex",
        gap:"25px",
        marginTop:"30px",
        flexWrap:"wrap"
      }}>


        <Card
        title="Total Leads"
        value={totalLeads}
        color="#2563eb"
        />


        <Card
        title="Converted"
        value={convertedLeads}
        color="#16a34a"
        />


        <Card
        title="Pending"
        value={pendingLeads}
        color="#f59e0b"
        />


      </div>





      <div style={{marginTop:"40px"}}>


      <Link to="/add-lead">

      <button style={buttonStyle}>
      + Add New Lead
      </button>

      </Link>



      <Link to="/leads">

      <button style={{
        ...buttonStyle,
        background:"#16a34a",
        marginLeft:"15px"
      }}>
      View Leads
      </button>

      </Link>


      </div>



    </div>

  );

}



function Card({title,value,color}){


return(

<div style={{

background:color,
color:"white",
padding:"25px",
borderRadius:"15px",
width:"220px",
boxShadow:"0 5px 15px #ddd"

}}>

<h2>{value}</h2>

<p>{title}</p>


</div>

)

}





const buttonStyle={

padding:"12px 25px",
background:"#2563eb",
color:"white",
border:"none",
borderRadius:"8px",
cursor:"pointer"

};



export default Dashboard;