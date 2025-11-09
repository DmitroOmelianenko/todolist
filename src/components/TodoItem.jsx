import React from "react";
import styled from "styled-components";

const Item = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #0d0d0d;
  border: 1px solid #2a2a2a;
  border-radius: 8px;
  padding: 10px 14px;
  transition: all 0.25s ease;

`;

const Label = styled.span`
  flex: 1;
  margin-left: 10px;
  color: #fff;
  cursor: pointer;
  transition: color 0.2s;

  &:hover {
    color: #ccc;
  }
`;

const Button = styled.button`
  background: transparent;
  border: none;
  color: #fff;
  font-size: 18px;
  cursor: pointer;
  transition: color 0.2s;

  &:hover {
    color: #ff3b3b;
  }
`;

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <Item completed={todo.completed}>
      <input type="checkbox" checked={todo.completed} onChange={() => onToggle(todo.id)} />
      <Label onClick={() => onToggle(todo.id)}>{todo.text}</Label>
      <Button onClick={() => onDelete(todo.id)}>×</Button>
    </Item>
  );
}

export default TodoItem;
