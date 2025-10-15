import React from "react";
import Todoitem from "./Todoitem";

export default function Todos(props) {
  return (
    <div className="container">
      <div className="row">
        <h2 className="text-center m-3 text-size">Todos List</h2>
        {props.todos && props.todos.length > 0 ? (
          props.todos.map((todo) => <Todoitem todo={todo} key={todo.sno} />)
        ) : (
          <p>No todos to display</p>
        )}
      </div>
    </div>
  );
}
