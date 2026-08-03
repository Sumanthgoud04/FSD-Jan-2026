import React from "react";

const Child = React.memo(({ fruits }) => {
  console.log("Child Rendered");

  return (
    <div>
      <h2>Fruit List</h2>

      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>
    </div>
  );
});

export default Child;