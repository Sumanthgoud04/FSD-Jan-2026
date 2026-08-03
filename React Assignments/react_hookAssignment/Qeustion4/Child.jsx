import React from "react";

const Child = React.memo(({ style }) => {
  console.log("Child Rendered");

  return (
    <div>
      <h2 style={style}>
        React.memo Child Component
      </h2>
    </div>
  );
});

export default Child;