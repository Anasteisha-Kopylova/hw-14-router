import { useSearchParams } from "react-router-dom";
import { englishCourses } from "../mock/englishCourses.js";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import CourseCard from "../components/CourseCard";
import CourseFilters from "../components/CourseFilters";

export default function Courses() {
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get("search") ?? "";
  const category = searchParams.get("category") ?? "all";

  const filteredCourses = englishCourses.filter((course) => {
    const matchTitle = course.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchCategory = course.category
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchCategoryFilter =
      category === "all" ? true : course.category === category;
    return (matchTitle || matchCategory) && matchCategoryFilter;
  });

  const handleSearchChange = (value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set("search", value);
    else next.delete("search");
    setSearchParams(next);
  };

  const handleCategoryChange = (value) => {
    const next = new URLSearchParams(searchParams);
    if (value === "all") next.delete("category");
    else next.set("category", value);
    setSearchParams(next);
  };

  return (
    <Box sx={{ maxWidth: 700, mx: "auto", py: 4, px: 2 }}>
      <Typography variant="h4" gutterBottom>
        Courses
      </Typography>
      <CourseFilters
        search={search}
        category={category}
        onSearchChange={handleSearchChange}
        onCategoryChange={handleCategoryChange}
      />
      <Box>
        {filteredCourses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
        {filteredCourses.length === 0 && (
          <Typography variant="body2">Нічого не знайдено</Typography>
        )}
      </Box>
    </Box>
  );
}