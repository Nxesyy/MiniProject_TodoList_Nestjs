import { Injectable } from '@nestjs/common';
import { Todo } from './todos.module';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

@Injectable()
export class TodosService {
  private todos: Todo[] = [
    { id: 1, title: 'Belajar NestJS', status: 'pending' },
    { id: 2, title: 'Buat API', status: 'done' },
  ];

  findAll(): Todo[] {
    return this.todos;
  }

  findOne(id: number): Todo {
    return this.todos.find(todo => todo.id === id);
  }

  create(dto: CreateTodoDto): Todo {
    const newTodo: Todo = {
      id: this.todos.length + 1,
      ...dto,
    };
    this.todos.push(newTodo);
    return newTodo;
  }

  update(id: number, dto: UpdateTodoDto): Todo {
    const todo = this.findOne(id);
    if (!todo) throw new Error(`Todo with id ${id} not found`);

    if (dto.title !== undefined) todo.title = dto.title;
    if (dto.status !== undefined) todo.status = dto.status;

    return todo;
  }

  remove(id: number): void {
    this.todos = this.todos.filter(todo => todo.id !== id);
  }
}
