import { Button, Divider, Link, Stack } from "@mui/material";
import React, { useState } from "react";
import { GrDocumentDownload } from "react-icons/gr";
import { RiFileEditFill } from "react-icons/ri";
import { FaHistory } from "react-icons/fa";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Edit from "./Edit";
import { jsPDF } from 'jspdf'
import html2canvas from "html2canvas";
import { addResumeHistoryAPI } from "../services/allAPIs";



const Preview = ({ formData, setFormData }) => {
  const [resumeId, setResumeId] = useState("")
  console.log(formData);
  const { personalData, education, experience, skills, summary,id } = formData;


  const [downloadStatus,setDownloadStatus]=useState(false)

  const [updateData,setUpdateData]=useState(false) //to pass updated data from child(edit) to parent(preview)


  const downloadPDF = async ()=>{
    const input = document.getElementById("result") //to get tag with id result
    const canvas= await html2canvas(input,{scale:2}) //convert seected html to canvas or screenshot
    const imgdata=canvas.toDataURL('image/png') //to convert canvas into image url
    
    // create pdf
    const pdf = new jsPDF("p","mm","a4")
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = (canvas.height*pdfWidth)/canvas.width

    pdf.addImage(imgdata,'PNG',0,0,pdfWidth,pdfHeight)
    // save pdf
    pdf.save('resume.pdf')

    try{
      const result=await addResumeHistoryAPI(formData)
      //console.log(result)
      setResumeId(result.data.id)
      setDownloadStatus(true)
    }
    catch(err){
      console.log(err)
    }
  }
  console.log(resumeId);
  

  const handleUpdateData=(data)=>{
    setUpdateData(data)
  }

  return (
    <div>
      <Stack
        direction="row"
        spacing={2}
        sx={{ justifyContent: "flex-end", alignItems: "center" }}
      >
        {
          downloadStatus ? (
          <Stack direction="row">
            <Button onClick={downloadPDF}>{" "}
              <GrDocumentDownload className="fs-4" />
            </Button>
            <Edit resumeId={resumeId} onUpdate={handleUpdateData} />
            <Link href={"./history"}>
            <Button>
            <FaHistory className="fs-4" />
            </Button>
            </Link>
          </Stack>
        ) : (
          <Button onClick={downloadPDF}>{" "}
            <GrDocumentDownload className="fs-4" />{" "}
          </Button>
        )}
      </Stack>

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          "& > :not(style)" :{
            m: 1,
            width: 700,
            p: 5,
             mt:5,
            borderRadius: 2,
          }
        }}
      >
        <Paper id="result"
          elevation={7} 
          sx={{
            width: 700,
            p: 5,
             mt:5,
            borderRadius: 2,
          }}
          
        >
          {
            updateData?<Typography variant="h4" component="h3" align="center" gutterBottom>
            {updateData.personalData.name}
          </Typography> :
          <Typography variant="h4" component="h3" align="center" gutterBottom>
            {formData.personalData.name}
          </Typography>
          }

          {
            updateData ? <Typography
            variant="subtitle1"
            color="#2196f3"
            align="center"
            gutterBottom
          >
            {updateData.personalData.jobTitle}
          </Typography> :
          <Typography
            variant="subtitle1"
            color="#2196f3"
            align="center"
            gutterBottom
          >
            {formData.personalData.jobTitle}
          </Typography>
          }

          {
            updateData ? <Typography variant="body2" align="center" gutterBottom>
            {updateData.personalData.email} | {updateData.personalData.phoneNumber}{" "}
            | {updateData.personalData.location}
          </Typography> :
          <Typography variant="body2" align="center" gutterBottom>
            {formData.personalData.email} | {formData.personalData.phoneNumber}{" "}
            | {formData.personalData.location}
          </Typography>
          }

          {
            updateData ? <Typography variant="body2" align="center" mb={3}>
            <Link
              href={updateData.personalData.gitHub}
              target="_blank"
              sx={{ mx: 1 }}
            >
              Github
            </Link>
            <Link
              href={updateData.personalData.linkedIn}
              target="_blank"
              sx={{ mx: 1 }}
            >
              LinkedIn
            </Link>
            <Link
              href={updateData.personalData.portFolio}
              target="_blank"
              sx={{ mx: 1 }}
            >
              Portfolio
            </Link>
          </Typography> :
          <Typography variant="body2" align="center" mb={3}>
            <Link
              href={formData.personalData.gitHub}
              target="_blank"
              sx={{ mx: 1 }}
            >
              Github
            </Link>
            <Link
              href={formData.personalData.linkedIn}
              target="_blank"
              sx={{ mx: 1 }}
            >
              LinkedIn
            </Link>
            <Link
              href={formData.personalData.portFolio}
              target="_blank"
              sx={{ mx: 1 }}
            >
              Portfolio
            </Link>
          </Typography>
          }

          {/* Summary */}
          <Divider sx={{ my: 2 }}>Summary</Divider>
          {
            updateData ? <Typography gutterBottom>{updateData.summary}</Typography> :
            <Typography gutterBottom>{formData.summary}</Typography>
          }

          {/* Education */}
          <Divider sx={{ my: 2 }}>Education</Divider>
          {
            updateData ? <Typography variant="h6" align="center" gutterBottom>
            {updateData.education.course}
          </Typography> :
          <Typography variant="h6" align="center" gutterBottom>
            {formData.education.course}
          </Typography>
          }
          
          {
            updateData ? <Typography variant="body2" align="center">
            {updateData.education.college} | {updateData.education.university} |{" "}
            {updateData.education.year}
          </Typography> :
          <Typography variant="body2" align="center">
            {formData.education.college} | {formData.education.university} |{" "}
            {formData.education.year}
          </Typography>
          }


          {/* professional  */}
          <Divider sx={{ my: 2 }}>Professional Experience</Divider>
          {
            updateData ? <Typography variant="h6" align="center" gutterBottom>
            {updateData.experience.jobRole}
          </Typography>:
          <Typography variant="h6" align="center" gutterBottom>
            {formData.experience.jobRole}
          </Typography>
          }


          {
            updateData ? <Typography variant="body2" align="center">
            {updateData.experience.company} | {updateData.experience.location} |{" "}
            {updateData.experience.duration}
          </Typography>:<Typography variant="body2" align="center">
            {formData.experience.company} | {formData.experience.location} |{" "}
            {formData.experience.duration}
          </Typography>
          }

          {/* skills */}
          <Divider>Skills</Divider>
          {
            updateData? <Stack direction={"row"} justifyContent={"space-evenly"} sx={{flexWrap:"wrap"}} spacing={{xs:1,sm:2}}>
            {
              updateData?.skills?.map((item)=>(
                <div  className="mt-3">
                  <Button variant="contained">{item}</Button>
                </div>
              ))
            }
            
          </Stack> :<Stack direction={"row"} justifyContent={"space-evenly"} sx={{flexWrap:"wrap"}} spacing={{xs:1,sm:2}}>
            {
              skills.map((item)=>(
                <div  className="mt-3">
                  <Button variant="contained">{item}</Button>
                </div>
              ))
            }
            
          </Stack>
          }
        </Paper>
      </Box>
    </div>
  );
};

export default Preview;
