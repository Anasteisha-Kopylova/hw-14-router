import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import PropTypes from "prop-types";
import { englishCourses } from "../mock/englishCourses.js";

export default function CourseFilters({
  search,
  category,
  onSearchChange,
  onCategoryChange,
}) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        gap: 2,
        mb: 2,
      }}
    >
      <TextField
        label="Search"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        fullWidth
      />
      <Select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        fullWidth
      >
        <MenuItem value="all">all</MenuItem>
        {[...new Set(englishCourses.map((c) => c.category))].map((cat) => (
          <MenuItem key={cat} value={cat}>
            {cat}
          </MenuItem>
        ))}
      </Select>
    </Box>
  );
}

CourseFilters.propTypes = {
  search: PropTypes.string.isRequired,
  category: PropTypes.string.isRequired,
  onSearchChange: PropTypes.func.isRequired,
  onCategoryChange: PropTypes.func.isRequired,
};