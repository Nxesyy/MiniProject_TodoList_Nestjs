import { TodoModel } from './todo.model.js';

describe('TodoModel', () => {
  it('should be defined', () => {
    expect(new TodoModel()).toBeDefined();
  });
});
