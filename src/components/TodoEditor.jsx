import React, { useState } from "react";
import styled from "styled-components";

const Form = styled.form`
  display: flex;
  gap: 10px;
  margin-bottom: 25px;
`;

const Input = styled.input`
  flex: 1;
  padding: 10px 14px;
  background: #0d0d0d;
  border: 1px solid #333;
  color: #fff;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.2s ease;

  &:focus {
    outline: none;
    border-color: #fff;
  }
`;

const Button = styled.button`
  background: #fff;
  color: #000;
  border: none;
  border-radius: 8px;
  padding: 10px 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: #e0e0e0;
  }
`;

function TodoEditor({ onAdd }) {
  const [textValue, setTextValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (textValue.trim()) {
      onAdd(textValue);
      setTextValue("");
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Input
        type="text"
        placeholder="Нове завдання..."
        value={textValue}
        onChange={(e) => setTextValue(e.target.value)}
      />
      <Button type="submit">Додати</Button>
    </Form>
  );
}

export default TodoEditor;
