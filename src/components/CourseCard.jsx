import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import { Link as RouterLink } from "react-router-dom";
import PropTypes from "prop-types";

export default function CourseCard({ course }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        border: "1px solid #eee",
        borderRadius: 2,
        p: 2,
        mb: 1,
      }}
    >
      <Box>
        <Typography fontWeight={600}>{course.title}</Typography>
        <Typography variant="body2" color="text.secondary">
          {course.level} • {course.category}
        </Typography>
      </Box>
      <Button component={RouterLink} to={`/courses/${course.id}`}>
        Деталі
      </Button>
    </Box>
  );
}

CourseCard.propTypes = {
  course: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    level: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
  }).isRequired,
};
