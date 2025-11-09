import React, { useState } from "react";
import styled, { createGlobalStyle } from "styled-components";
import todosData from "./data/todo.json";
import TodoList from "./components/TodoList";
import TodoEditor from "./components/TodoEditor";
import Filter from "./components/Filter";
import Info from "./components/Info";

const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Momo+Trust+Display&display=swap');

  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    background: #0d0d0d;
    color: #fff;
    font-family: 'Momo Trust Display', sans-serif;
    -webkit-font-smoothing: antialiased;
  }

  input, button {
    font-family: 'Momo Trust Display', sans-serif;
  }
`;

const Wrapper = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 50px 20px;
`;

const Card = styled.div`
  width: 100%;
  max-width: 600px;
  background: #111;
  border: 1px solid #333;
  border-radius: 18px;
  padding: 30px;
  box-shadow: 0 0 30px rgba(255, 255, 255, 0.05);
`;

const Title = styled.h1`
  text-align: center;
  margin-bottom: 25px;
  font-weight: 600;
  font-size: 2rem;
  color: #f2f2f2;
  letter-spacing: 0.8px;
`;

function App() {
  const [todos, setTodos] = useState(todosData);
  const [filter, setFilter] = useState("");

  const addTodo = (text) => {
    if (!text.trim()) return;
    const newTodo = { id: Date.now().toString(), text, completed: false };
    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id) =>
    setTodos(
      todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );

  const deleteTodo = (id) => setTodos(todos.filter((t) => t.id !== id));

  const handleFilter = (value) => setFilter(value);

  const visibleTodos = todos.filter((t) =>
    t.text.toLowerCase().includes(filter.toLowerCase())
  );

  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;

  return (
    <>
      <GlobalStyle />
      <Wrapper>
        <Card>
          <Title>To-Do List</Title>
          <TodoEditor onAdd={addTodo} />
          <Filter value={filter} onChange={handleFilter} />
          <TodoList todos={visibleTodos} onToggle={toggleTodo} onDelete={deleteTodo} />
          <Info total={total} completed={completed} />
        </Card>
      </Wrapper>
    </>
  );
}

export default App;
