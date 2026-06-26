import { useEffect, useState } from "react";


function Leads() {


  const [leads, setLeads] = useState([]);

  const [search, setSearch] = useState("");

  const [filter, setFilter] = useState("All");




  const getLeads = async () => {

    try {

      const res = await fetch(
        "http://localhost:5000/api/leads"
      );

      const data = await res.json();

      setLeads(data);


    } catch (error) {

      console.log(error);

    }

  };




  useEffect(() => {

    getLeads();

  }, []);







  const deleteLead = async (id) => {


    const confirmDelete = window.confirm(
      "Delete this lead?"
    );


    if (!confirmDelete) return;



    await fetch(
      `http://localhost:5000/api/leads/${id}`,
      {
        method: "DELETE"
      }
    );


    getLeads();


  };








  const updateStatus = async (id, status) => {


    await fetch(
      `http://localhost:5000/api/leads/${id}`,
      {

        method: "PUT",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          status: status
        })

      }
    );


    getLeads();


  };







  const filteredLeads = leads.filter((lead) => {


    const searchMatch =
      lead.name
      .toLowerCase()
      .includes(search.toLowerCase());



    const statusMatch =
      filter === "All" ||
      lead.status === filter;



    return searchMatch && statusMatch;


  });








  return (

    <div
      style={{
        padding: "30px",
        background: "#f8fafc",
        minHeight: "100vh"
      }}
    >


      <h1>All Leads</h1>




      <div
        style={{
          display:"flex",
          gap:"20px",
          marginBottom:"25px"
        }}
      >



        <input

          type="text"

          placeholder="Search lead..."

          value={search}

          onChange={(e)=>setSearch(e.target.value)}

          style={{
            padding:"12px",
            width:"250px",
            borderRadius:"8px",
            border:"1px solid #ccc"
          }}

        />




        <select

          value={filter}

          onChange={(e)=>setFilter(e.target.value)}

          style={{
            padding:"12px",
            borderRadius:"8px"
          }}

        >

          <option>All</option>

          <option>Pending</option>

          <option>Contacted</option>

          <option>Converted</option>


        </select>


      </div>







      {
        filteredLeads.length === 0 ?


        (

          <h3>No Leads Found</h3>

        )


        :


        (

        <table

          width="100%"

          cellPadding="12"

          style={{
            background:"white",
            borderRadius:"10px"
          }}

        >



          <thead>

            <tr>

              <th>Name</th>

              <th>Email</th>

              <th>Phone</th>

              <th>Status</th>

              <th>Action</th>


            </tr>


          </thead>





          <tbody>


          {


          filteredLeads.map((lead)=>(


            <tr key={lead._id}>


              <td>{lead.name}</td>


              <td>{lead.email}</td>


              <td>{lead.phone}</td>




              <td>


                <select

                  value={lead.status}

                  onChange={(e)=>
                    updateStatus(
                      lead._id,
                      e.target.value
                    )
                  }

                >

                  <option>Pending</option>

                  <option>Contacted</option>

                  <option>Converted</option>


                </select>


              </td>






              <td>


                <button

                  onClick={() =>
                    deleteLead(lead._id)
                  }

                  style={{
                    background:"red",
                    color:"white",
                    border:"none",
                    padding:"8px 15px",
                    borderRadius:"5px",
                    cursor:"pointer"
                  }}

                >

                  Delete

                </button>


              </td>



            </tr>


          ))


          }


          </tbody>


        </table>

        )

      }



    </div>

  );


}


export default Leads;