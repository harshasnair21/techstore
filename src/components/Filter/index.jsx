import React from "react";

const FiterSidebar = ({ categories, selected, setSelected }) => {
  return (
    <div>
      <aside className="filter-sidebar">
        <h3>Filters</h3>
        <ul>
          <li
            onClick={() => setSelected(" ")}
            className={setSelected ? "active" : ""}
          >
            All
          </li>
        </ul>
      </aside>
    </div>
  );
};

export default FiterSidebar;
