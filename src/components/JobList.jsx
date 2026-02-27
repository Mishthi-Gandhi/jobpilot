import { useContext } from "react";
import { JobContext } from "../context/JobContext";
import JobCard from "./JobCard";
import { Typography } from "@mui/material";
import Filter from "./Filters";
export default function JobList({modifyJob,filteredjobs}){
  
  

 if(filteredjobs.length===0){
  return(
    <Typography variant="body1">
      No jobs added yet.
    </Typography>
  );
 }
 
 return(
  <>
  {
    filteredjobs.map((job)=><JobCard key={job.id} modifyJob={modifyJob} job={job}/>)
  }
  </>
 );
}
