import React from 'react';
import styled from 'styled-components';

const TodoList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 12px 0;
`;

const TodoItem = styled.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  margin: 6px 0;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 6px;

  &:hover {
    background: #f9fafb;
  }
`;

const TodoText = styled.span`
  font-size: 14px;
  color: #111827;
  flex: 1;
  text-align: left;
`;

const DeleteButton = styled.button`
  padding: 6px 10px;
  font-size: 13px;
  background: #ef4444;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  cursor: pointer;

  &:hover {
    background: #dc2626;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 16px;
  color: #6b7280;
  font-size: 14px;
`;

const RenderComponent = ({ todos, onDelete }) => {
  if (todos.length === 0) {
    return <EmptyState>Введіть дані, щоб почати </EmptyState>;
  }

  return (
    <TodoList>
      {todos.map((todo) => (
        <TodoItem key={todo.id}>
          <TodoText>{todo.name}</TodoText>
          <DeleteButton onClick={() => onDelete(todo.id)}>Delete</DeleteButton>
        </TodoItem>
      ))}
    </TodoList>
  );
};

export default RenderComponent;
