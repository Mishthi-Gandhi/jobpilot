import {createContext,useState,useEffect} from "react";
export const JobContext=createContext();
export const JobProvider=({children})=>{
const [jobs,setJobs]=useState(()=>
{
  const saved=localStorage.getItem("jobs");
  return saved?JSON.parse(saved):[];
}
);
useEffect(()=>
{
localStorage.setItem("jobs",JSON.stringify(jobs));
},[jobs])
const addJob=(job)=>{
  setJobs((prevJobs)=>[...prevJobs,job]);
};
const updateJob=(id,updatejob)=>
{
  setJobs((prevJobs)=>
  prevJobs.map((job)=>
  {
    return job.id==id?{...job,...updatejob}:job
  }))

}
const deleteJob=(id)=>
{
setJobs((prevJobs)=>prevJobs.filter((job)=>job.id!=id));
}
return(
  <JobContext.Provider value={{jobs,addJob,updateJob,deleteJob}}>
    {children}
  </JobContext.Provider>
);
}