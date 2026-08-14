import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import MyComponent1 from "./MyComponent1.jsx";
import MyComponent2 from "./MyComponent2.jsx";

/**
 * Cách viết thứ 1: rối hơn
 */
// const items = ["JavaScript", "ES6", "TypeScript"];
// const elements = React.createElement(
//   "section",
//   { id: "technologies" },
//   React.createElement("h1", null, "Programming Languages"),
//   React.createElement(
//     "ul", 
//     { className: "technologies" },
//     items.map((technology, i) => React.createElement(
//       "li",
//       { key: i },
//       technology
//     ))
//   )
// );

// createRoot(document.getElementById("root")).render(elements);

/**
 * Cách viết thứ 2: ngắn gọn hơn
 */
// createRoot(document.getElementById("root")).render(<App/>);

/**
 * Khai báo Functional Component
 */
// createRoot(document.getElementById("root")).render(<MyComponent1 />);

/**
 * Khai báo Class Component
 */
createRoot(document.getElementById("root")).render(<MyComponent2 />);