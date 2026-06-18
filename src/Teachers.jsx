import React from "react";
import { Link } from "react-router";

const Teachers = () => {
  const teacherlist = [
    { name: "Abc", id: 1 },
    { name: "Xyz", id: 2 },
    { name: "thp", id: 3 },
  ];
  return<> <div>Teachers</div>
  {
    teacherlist.map((data,indess)=>
        (
            
            <>
            <h1><Link to={"/teacher/"+data.id+"/"+data.name}>{data.name}</Link></h1>
            </>
        )
    )
  }
  </>;
};

export default Teachers;
