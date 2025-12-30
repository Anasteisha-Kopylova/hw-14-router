import { Outlet } from "react-router-dom";
import Container from "@mui/material/Container";
import Header from "./Header.jsx";

export default function Layout() {
  return (
    <>
      <Header />
      <Container maxWidth="md" sx={{ py: 3 }}>
        <Outlet />
      </Container>
    </>
  );
}
