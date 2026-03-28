import { textFormatter } from '../formatters';

describe('Table formatter utils', () => {
  it('text formatter should correct format strings', () => {
    expect(textFormatter({ someProp1: { someProp2: 'hello' } } as any, 'someProp1.someProp2'))
      .toEqual('hello');
  });
});
