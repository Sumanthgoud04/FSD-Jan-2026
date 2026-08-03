import { Link, Outlet } from "react-router-dom";

function Layout() {
  return (
    <>
      <nav
        style={{
          padding: "15px",
          backgroundColor: "#333",
          marginBottom: "20px",
        }}
      >
        <Link
          to="/"
          style={{
            color: "white",
            marginRight: "20px",
            textDecoration: "none",
          }}
        >
          Home
        </Link>

        <Link
          to="/notes"
          style={{
            color: "white",
            marginRight: "20px",
            textDecoration: "none",
          }}
        >
          Notes
        </Link>

        <Link
          to="/add"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Add Note
        </Link>
      </nav>

      <div style={{ padding: "20px" }}>
        <Outlet />
      </div>
    </>
  );
}

export default Layout;