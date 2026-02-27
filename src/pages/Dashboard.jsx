import {Container,Grid,Box,Typography,Button,IconButton} from "@mui/material";
import { useState,useEffect, useContext,useMemo } from "react";
import AddIcon from '@mui/icons-material/Add'
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import JobForm from "../components/JobForm";
import JobList from "../components/JobList";
import { interviewNotification, requestNotificationPermission } from "../utils/notification";
import { JobContext } from "../context/JobContext";
import dayjs from "dayjs";
import Filter from "../components/Filters";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
export default function Dashboard({darkMode,toggleTheme}){
  const [openForm,setOpenForm]=useState(false);
  const [editJob,setEditJob]=useState(null);
  const {jobs,updateJob}=useContext(JobContext)
  const [notification,setNotification]=useState(Notification.permission=="granted"?true:false)
  const [filter,setFilter]=useState({
    appliedDate:null,
     role:"",
    status:"",
    stage:""
  })

  const filteredjobs=useMemo(()=>
  {
    return jobs.filter((job)=>
    {
      if(filter.appliedDate){
       const filterdate=dayjs(filter.appliedDate).startOf("day");
       const appdate=dayjs(job.appliedDate).startOf("day");
       if(!appdate.isAfter(filterdate)){
        return false;
       }
      }
      if(filter.status && job.status!==filter.status){
        return false;
      }
      if(filter.stage && job.stage!==filter.stage){
        return false;
      }
      if(filter.role && !(job.role.toLowerCase().includes(filter.role.toLowerCase()))){
        return false;
      }
      return true;
    })
  },[jobs,filter])
  useEffect(()=>
  {
  if(!notification){
    return;
  }
    jobs.forEach((job)=>
    {
  
      if(!job.interviewDate){
        return;
      }
    
      const interviewdate=dayjs(job.interviewDate).startOf("day");
      const today=dayjs().startOf("day");
      if(interviewdate.diff(today,"day")===1 && !job.notifiedBefore){
        
        interviewNotification(job,"before",notification)
        updateJob(job.id,{notifiedBefore:true});
      }
      if(interviewdate.isSame(today,"day") && !job.notifiedOn){
        
         interviewNotification(job,"curr",notification)
          updateJob(job.id,{notifiedOn:true});
      }
    })
  },[jobs,notification,updateJob]);
  const modifyJob=(job)=>
  {
    setEditJob(job);
    setOpenForm(true);
  }
  return(
    <Container sx={{mt:4} } >
      <Box  sx={{display:"flex",alignItems:"center",justifyContent:"space-between", mb:3}}>
     
<Typography variant="h3" component="h1" sx={{fontWeight:"bold",textAlign:"center"}}>Job Tracker</Typography>

        {!openForm &&
         <Box display={"flex"} gap={3}>
         <Button  variant="contained" sx={{textAlign:"right"}} startIcon={<AddIcon/>} onClick={()=>
          setOpenForm(true)}>Add new Job</Button>
          <Button variant="outlined" onClick={async ()=>{
            if(Notification.permission==="granted"){
               setNotification((prev)=>!prev)
            }
            else{
              const result=await requestNotificationPermission();
              setNotification(result==="granted")
            }
           
          } }startIcon={<NotificationsActiveIcon/>}>{!notification?"Enable Notification":"Enabled"}</Button>
          <IconButton onClick={toggleTheme}>{darkMode?<LightModeIcon/>:<DarkModeIcon/>}</IconButton>
           </Box>
        }
   
      </Box>
      <Grid container spacing={3} >
          {!openForm &&
        <Grid item xs={12} md={8}>
          <Filter onFilterChange={setFilter}></Filter>
          <JobList  modifyJob={modifyJob} filteredjobs={filteredjobs} />
        </Grid>
}
        
        {openForm && <Grid item xs={12} md={5}>
          <JobForm editJob={editJob}  onClose={()=>{
            setOpenForm(false)
            setEditJob(null)
          }} ></JobForm>
        </Grid>}
        
      </Grid>
    </Container>
  );
}