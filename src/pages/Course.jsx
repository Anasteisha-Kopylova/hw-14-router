import { useParams, useNavigate } from "react-router-dom";
import { englishCourses } from "../mock/englishCourses.js";

import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";

export default function Course() {
  const { id } = useParams();
  const navigate = useNavigate();

  const course = englishCourses.find((c) => c.id === id);

  if (!course) {
    return (
      <Box sx={{ maxWidth: 600, mx: "auto", py: 4, px: 2 }}>
        <Typography variant="h4" gutterBottom>
          Course not found
        </Typography>
        <Button variant="contained" onClick={() => navigate("/courses")}>
          Back to courses
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 600, mx: "auto", py: 4, px: 2 }}>
      <Typography variant="h4" gutterBottom>
        Course details
      </Typography>
      <Box sx={{ border: "1px solid #eee", borderRadius: 2, p: 2, mb: 2 }}>
        {Object.entries(course)
          .filter(([key]) => key !== "id")
          .map(([key, value]) => (
            <Typography key={key}>
              <b>{key.charAt(0).toUpperCase() + key.slice(1)}:</b> {value}
            </Typography>
          ))}
      </Box>
      <Box sx={{ display: "flex", gap: 2 }}>
        <Button variant="contained" onClick={() => navigate(-1)}>
          Назад до списку
        </Button>
        <Button variant="outlined" onClick={() => navigate("/courses")}>
          До курсів
        </Button>
      </Box>
    </Box>
  );
}