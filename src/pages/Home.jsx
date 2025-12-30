import { Link as RouterLink } from "react-router-dom";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";

export default function Home() {
  return (
    <Box sx={{ maxWidth: 600, mx: "auto", py: 4, px: 2 }}>
      <Typography variant="h4" gutterBottom>
        Home
      </Typography>
      <Typography variant="body1" gutterBottom>
        У цьому застосунку представлений список курсів з англійської мови.
        <br />
        Оберіть розділ для продовження роботи.
      </Typography>
      <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
        <Button variant="contained" component={RouterLink} to="/courses">
          Список курсів
        </Button>
        <Button variant="outlined" component={RouterLink} to="/profile">
          Профіль користувача
        </Button>
      </Box>
    </Box>
  );
}