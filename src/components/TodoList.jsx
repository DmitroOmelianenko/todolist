import styled from "styled-components";
import TodoItem from "./TodoItem";

export const List = styled.ul`
list-style: none;
margin: 0 0 25px;
padding: 0;
display: flex;
flex-direction: column;
gap: 10px;
`

function TodoList({ todos, onToggle, onDelete}) {
    return( 
        <List>
          {todos.map((t) => (
            <TodoItem
            key={t.id}
            todo={t}
            onToggle={onToggle}
            onDelete={onDelete}
            />
          ))}
       
       </List>
    )
}

export default TodoList;