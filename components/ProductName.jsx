import { Fragment } from "react";

// Keeps hyphenated words such as "Toe-Loop" together when a name wraps.
export default function ProductName({ name }) {
  return name.split(" ").map((word, index) => (
    <Fragment key={index}>
      {index > 0 && " "}
      <span className="whitespace-nowrap">{word}</span>
    </Fragment>
  ));
}
