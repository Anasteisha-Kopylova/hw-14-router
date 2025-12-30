import { useNavigate } from "react-router-dom";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";

export default function Profile() {
  const navigate = useNavigate();

  return (
    <Box sx={{ maxWidth: 600, mx: "auto", py: 4, px: 2 }}>
      <Typography variant="h4" gutterBottom>
        Profile
      </Typography>

      <Typography variant="body1" gutterBottom>
        Тут буде інформація про користувача.
      </Typography>

      <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
        <Button variant="contained" onClick={() => navigate("/courses")}>
          Перейти до курсів
        </Button>
      </Box>
    </Box>
  );
}