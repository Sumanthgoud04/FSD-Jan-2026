import { memo, useRef } from "react";

const UserCard = memo(function UserCard({ user, selected, onSelect }) {
  // Count how many times this card renders
  const renderCount = useRef(0);
  renderCount.current++;

  console.log(`${user.name} Render Count: ${renderCount.current}`);

  /*
    React.memo prevents unnecessary re-renders.

    If you remove React.memo, every UserCard will re-render
    whenever the parent component re-renders,
    even if that user's props have not changed.
  */

  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "15px",
        marginBottom: "15px",
        borderRadius: "8px",
        backgroundColor: selected ? "#d4edda" : "#f8f9fa",
      }}
    >
      <h2>{user.name}</h2>

      <p>
        <strong>Email:</strong> {user.email}
      </p>

      <p>
        <strong>Phone:</strong> {user.phone}
      </p>

      <p>
        <strong>Company:</strong> {user.company.name}
      </p>

      <button onClick={() => onSelect(user.id)}>
        {selected ? "Selected" : "Select"}
      </button>
    </div>
  );
});

export default UserCard;