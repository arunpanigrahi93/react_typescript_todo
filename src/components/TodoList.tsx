import React from "react";
import type { Todo } from "../model";
interface Props {
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
}

const TodoList = ({ todos, setTodos }: Props) => {
  return (
    <div>
      {todos.map((item) => (
        <li key={item.id}>
          {item.id}, {item.todo}, {item.isDone}
        </li>
      ))}
    </div>
  );
};

export default TodoList;
