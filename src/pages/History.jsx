import React, { useState } from "react";
import { Button, Divider, Link, Stack } from "@mui/material";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import { MdDelete } from "react-icons/md";
import { getResumeHistoryAPI } from "../services/allAPIs";
import { useEffect } from "react";
import { deleteResumeHistoryAPI } from "../services/allAPIs";

const History = () => {
  const [history, setHistory] = useState([]);
  const getHistory = async () => {
    const result = await getResumeHistoryAPI();
    console.log(result);
    setHistory(result.data);
  };
  console.log(history);

  useEffect(() => {
    getHistory();
  }, []);

  const deleteHistory = async (id) => {
    try {
      const result = await deleteResumeHistoryAPI(id);
      console.log(result);
      getHistory();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <Typography variant="h5" my={3} align="center" gutterBottom>
        Resume Downloaded History
      </Typography>
      <Stack
        direction={"row"}
        useFlexGap
        sx={{
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {history.length > 0
          ? history?.map((item, index) => (
              <Paper elevation={7} sx={{ width: 350, p: 5, m: 3 }}>
                <Button sx={{ float: "right" }}>
                  <MdDelete
                    onClick={() => deleteHistory(item.id)}
                    color="red"
                    fontSize={"26px"}
                  />
                </Button>
                <Typography
                  variant="h4"
                  component="h3"
                  align="center"
                  gutterBottom
                >
                  {item.personalData.name}
                </Typography>

                <Typography
                  variant="subtitle1"
                  color="#2196f3"
                  align="center"
                  gutterBottom
                >
                  {item.experience.jobRole}
                </Typography>
                <Divider></Divider>

                <Typography variant="h6" align="center" gutterBottom>
                  {item.education.course}
                </Typography>
                <Typography variant="body2" align="center">
                  {item.education.college} | {item.education.university} |{" "}
                  {item.education.year}
                </Typography>
              </Paper>
            ))
          : "No History"}
      </Stack>
    </div>
  );
};

export default History;
