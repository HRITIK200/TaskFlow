import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div>
      <h1>404 - Page Not Found</h1>
      <Link to="/dashboard">
        Go to Dashboard
      </Link>
    </div>
  );
}

export default NotFound;