import {useState, useContext} from "react";
import {Paper,TextField,Button,MenuItem,Typography,Stack} from '@mui/material';
import {DatePicker, DesktopDatePicker} from '@mui/x-date-pickers'
import dayjs from "dayjs";
import { JobContext } from "../context/JobContext";
export default function JobForm({onClose,editJob}){
  const {addJob,updateJob}=useContext(JobContext);
  const [job,setJob]=useState(editJob?{
    ...editJob,
    appliedDate:dayjs(editJob.appliedDate),
    interviewDate:editJob.interviewDate?dayjs(editJob.interviewDate):null,
    notifiedBefore:false,
    notifiedOn:false
  }
    :
    {
    company:"",
    role:"",
    status:"Applied",
    stage:"",
    appliedDate:dayjs(),
    interviewDate:null,
    notifiedBefore:false,
    notifiedOn:false
  });
  const handleClose=()=>
  {
    onClose();
  }
  const handleSubmit=()=>
  {
    if(!job.company || !job.role){
      return;
    }
    if(editJob){
      updateJob(editJob.id,job)
    }
    else{
    addJob({...job,id:Date.now()});
    }
    handleClose();
  }
  return(
    <Paper elevation={3} sx={{p:3,borderRadius:4}}>
    <Typography variant="h6" gutterBottom>
      {editJob?"Update Job":"Add Job Application"}
    </Typography>
    <TextField label="Company Name" fullWidth sx={{mb:2}}
    value={job.company} onChange={(e)=>{
      setJob({...job,company:e.target.value})
    }}
    />
     <TextField label="Job Role" fullWidth sx={{mb:2}}
    value={job.role} onChange={(e)=>{
      setJob({...job,role:e.target.value})
    }}
    />
    <TextField select label="Status" fullWidth sx={{mb:2}}
    value={job.status} onChange={(e)=>{
      setJob({...job,status:e.target.value})
    }}
    >
    <MenuItem value="Applied">Applied</MenuItem>
         <MenuItem value="Interview">Interview</MenuItem>
          <MenuItem value="Selected">Selected</MenuItem>
           <MenuItem value="Rejected">Rejected</MenuItem>
          </TextField>
        {
          job.status==="Interview" && (
            <TextField select label="Stage" fullWidth sx={{mb:2}}
    value={job.stage} onChange={(e)=>{
      setJob({...job,stage:e.target.value})
    }}
    >
    <MenuItem value="HR">HR</MenuItem>
    <MenuItem value="Technical">Technical</MenuItem>
    <MenuItem value="Manager">Manager</MenuItem>
    </TextField>
          )
        }
        <DesktopDatePicker label="Applied Date"
    value={job.appliedDate} onChange={(value)=>{
      setJob({...job,appliedDate:value})
    }}
    slotProps={{textField:{fullWidth:true,sx:{mb:2}}}}
/>
{job.status==="Interview" &&
<DesktopDatePicker label="Interview Date"
    value={job.interviewDate} onChange={(value)=>{
      setJob({...job,interviewDate:value})
    }}
    slotProps={{textField:{fullWidth:true,sx:{mb:2}}}}
/>}
<Stack direction="row" spacing={2} mt={2}>
  <Button variant="contained" fullWidth onClick={handleSubmit}>
Save
</Button>
<Button variant="outlined" fullWidth onClick={handleClose} >
  Cancel
</Button>
</Stack>
    </Paper>
    
  );
}