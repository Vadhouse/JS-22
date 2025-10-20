// Лекція 7 Стилізація
// Продовжимо працювати з нашим to do додатком
// Добавити стилі використовуючи один з підходів які ми розглянули у лекції
//

import React from 'react';
import styled from 'styled-components';
import RenderComponent from './RenderComponent';

const AppContainer = styled.div`
  text-align: center;
  background: #f5f5f5;
  min-height: 100vh;
  padding: 16px;
  font-family: Arial, sans-serif;
`;

const AppHeader = styled.header`
  background: #ffffff;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  max-width: 560px;
  margin: 0 auto;
`;

const TodoInput = styled.input`
  width: 100%;
  padding: 10px 12px;
  font-size: 16px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  outline: none;
  margin-bottom: 12px;
  box-sizing: border-box;

  &:focus {
    border-color: #3b82f6;
    box-shadow: none;
  }
`;

const TodoCount = styled.h2`
  color: #111827;
  font-size: 20px;
  margin: 12px 0;
  font-weight: 600;
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 8px;
  justify-content: center;
  margin-top: 12px;
  flex-wrap: wrap;
`;

const StyledButton = styled.button`
  padding: 8px 12px;
  font-size: 14px;
  font-weight: 500;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background: #f9fafb;
  color: #111827;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: #f3f4f6;
  }
`;

const AddButton = styled(StyledButton)`
  background: #2563eb;
  border-color: #2563eb;
  color: #ffffff;

  &:hover {
    background: #1d4ed8;
  }
`;

const ClearButton = styled(StyledButton)`
  background: #ef4444;
  border-color: #ef4444;
  color: #ffffff;

  &:hover {
    background: #dc2626;
  }
`;

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      input: '',
      todos: [
        { id: 1, name: 'First task' },
        { id: 2, name: 'Second task' },
        { id: 3, name: 'Third task' },
      ],
      nextId: 4,
    };

    this.addTodo = this.addTodo.bind(this);
    this.onChangeHandler = this.onChangeHandler.bind(this);
    this.onEnterHandler = this.onEnterHandler.bind(this);
    this.deleteTodo = this.deleteTodo.bind(this);
    this.clearTodos = this.clearTodos.bind(this);
  }

  componentDidMount() {
    try {
      const savedTodos = JSON.parse(localStorage.getItem('todos'));
      const savedNextId = JSON.parse(localStorage.getItem('nextId'));
      if (Array.isArray(savedTodos)) {
        this.setState({ todos: savedTodos });
      }
      if (typeof savedNextId === 'number' && !Number.isNaN(savedNextId)) {
        this.setState({ nextId: savedNextId });
      }
    } catch (e) {
      // ignore corrupt storage
    }
  }

  componentDidUpdate(prevProps, prevState) {
    if (
      prevState.todos !== this.state.todos ||
      prevState.nextId !== this.state.nextId
    ) {
      try {
        localStorage.setItem('todos', JSON.stringify(this.state.todos));
        localStorage.setItem('nextId', JSON.stringify(this.state.nextId));
      } catch (e) {
        // ignore storage errors
      }
    }
  }

  addTodo() {
    const trimmed = this.state.input.trim();
    if (trimmed === '') return;
    const newTodo = { id: this.state.nextId, name: trimmed };
    this.setState((prev) => ({
      todos: [...prev.todos, newTodo],
      input: '',
      nextId: prev.nextId + 1,
    }));
  }

  onChangeHandler(e) {
    this.setState({ input: e.target.value });
  }

  onEnterHandler(e) {
    if (e.key === 'Enter') {
      this.addTodo();
    }
  }

  deleteTodo(id) {
    this.setState((prev) => ({ todos: prev.todos.filter((t) => t.id !== id) }));
  }

  clearTodos() {
    this.setState({ todos: [], input: '', nextId: 1 }, () => {
      try {
        localStorage.removeItem('todos');
        localStorage.removeItem('nextId');
      } catch (e) {
        // ignore storage errors
      }
    });
  }

  render() {
    const { input, todos } = this.state;
    return (
      <AppContainer>
        <AppHeader>
          <TodoInput
            placeholder='Enter todo name'
            onKeyDown={this.onEnterHandler}
            onChange={this.onChangeHandler}
            value={input}
          />
          <TodoCount>{todos.length}</TodoCount>
          <RenderComponent todos={todos} onDelete={this.deleteTodo} />
          <ButtonContainer>
            <AddButton onClick={this.addTodo}>Add TO DO</AddButton>
            <ClearButton onClick={this.clearTodos}>Clear Todo List</ClearButton>
          </ButtonContainer>
        </AppHeader>
      </AppContainer>
    );
  }
}

export default App;
