import { Card,CardContent,Typography,Box,Chip,Stack,IconButton} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit"
import DeleteIcon from "@mui/icons-material/Delete"
import dayjs from "dayjs";
import { useContext } from "react";
import { JobContext } from "../context/JobContext";
export default function JobCard({job,modifyJob}){
  const appliedDate = dayjs(job.appliedDate);
  const interviewDate = job.interviewDate ? dayjs(job.interviewDate) : null;
  const {deleteJob}=useContext(JobContext);

  return(
    <Card elevation={3}  sx={{ width:300 ,borderRadius:3,mb:2,p:2,transition:"0.3s", "&:hover":{boxShadow:6,transform:"translateY(-2px)"}}}>
      <CardContent>
        <Stack direction={"row"} alignItems={"center"} justifyContent={"space-between"} mb={1}>
          <Typography variant="h6" >
          {job.role}
          </Typography>
        <Chip label={job.status} color={
          job.status==="Applied"?"default":job.status==="Interview"?"primary":job.status==="Selected"?"success":"error"
        } />
        </Stack>
        <Typography variant="h6" fontWeight={"bold"} mb={1}>
          {job.company}
        </Typography>
        {
          job.stage && (
            <Typography variant="body2" sx={{mb:1}}>
              Stage: {job.stage}
            </Typography>
          )
        }
          {job.appliedDate && (
              <Typography variant="body2" sx={{mb:1}}>
              Applied: {appliedDate.format("DD/MM/YYYY")}
              </Typography>
            )
          }
        {job.interviewDate && (
          <Typography variant="body2">
            Interview: {interviewDate.format("DD/MM/YYYY")}
          </Typography>
        )}
        <Box sx={{display:"flex",justifyContent:"flex-end",gap:1,mt:2}}>
        <IconButton
        size="small" color="primary" onClick={()=>
        {
          modifyJob(job);
        }
        }>
          <EditIcon></EditIcon>
        </IconButton>
        <IconButton size="small" color="error" onClick={()=>{
          deleteJob(job.id)
        }}>
        <DeleteIcon></DeleteIcon>
        </IconButton>
        </Box>
      </CardContent>
    </Card>
  );
}