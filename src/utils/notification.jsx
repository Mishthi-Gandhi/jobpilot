
export const requestNotificationPermission=()=>{
  if("Notification" in window){
    if(Notification.permission==="default"){
      Notification.requestPermission();
    }
  }
  else{
    return "Denied";
  }
};
export const interviewNotification=(job,type,notification)=>
{
  if(Notification.permission!="granted" || !notification){
    return
  }
const title=type==="before"?"⏰Interview is Tommorrow":"📢Interview is Today";
const body=`In ${job.company} company for role ${job.role}`;
new Notification(title,{
  body
})
};