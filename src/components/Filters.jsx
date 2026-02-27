import { useContext, useEffect, useState } from "react";
import {Box,FormControl,InputLabel,Select,MenuItem,TextField} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";

export default function Filter({onFilterChange}){
  const [role,setRole]=useState("");
  const [status,setStatus]=useState("");
  const [stage,setStage]=useState("");
  const [appliedDate,setAppliedDate]=useState(null);
useEffect(()=>
{
  onFilterChange({role,status,stage,appliedDate})
 

},[role,status,stage,appliedDate])
return(
  
  <Box sx={{display:"flex",gap:2,mb:3,flexWrap:"wrap"}}>
    <FormControl size="small" sx={{minWidth:150}}>
      <InputLabel>Status</InputLabel>
      <Select value={status} label="Status" onChange={(e)=>{setStatus(e.target.value)}}>
        <MenuItem value="">All</MenuItem>
        <MenuItem value="Applied">Applied</MenuItem>
        <MenuItem value="Interview">Interview</MenuItem>
        <MenuItem value="Selected">Selected</MenuItem>
        <MenuItem value="Rejected">Rejected</MenuItem>
      </Select>
    </FormControl>
    <FormControl size="small" sx={{minWidth:150}}>
      <InputLabel>Stage</InputLabel>
      <Select value={stage} label="Stage" onChange={(e)=>{setStage(e.target.value)}}>
        <MenuItem value="">All</MenuItem>
        <MenuItem value="HR">HR</MenuItem>
        <MenuItem value="Technical">Technical</MenuItem>
        <MenuItem value="Manager">Manager</MenuItem>
      </Select>
    </FormControl>
   <DatePicker label="Applied After" value={appliedDate} onChange={(value)=>
    {
      setAppliedDate(value)
    }
   } slotProps={{textField:{size:"small",sx:{minWidth:180}}}}>
   </DatePicker>
   <TextField label="Role" value={role} onChange={(e)=>
    {
      setRole(e.target.value)
    }
   } size="small">
   </TextField>
  </Box>
)
}