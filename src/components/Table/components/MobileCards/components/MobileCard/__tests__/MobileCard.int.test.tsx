import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '#shared/utils/testUtils';
import MobileCard from '../index';

function ActionCell({ columnDefinition, item }: any) {
  return (
    <div data-xpath="action-cell" data-title={columnDefinition.title}>
      Action-
      {item.actionInfo}
    </div>
  );
}

describe('MobileCard', () => {
  const item = {
    firstName: 'John',
    age: 30,
    user: { name: 'Alice' },
    actionInfo: 'DoIt',
  };

  const columns = [
    { property: 'firstName', title: 'First Name' },
    { property: 'age', title: 'Age', cellClass: 'cell-age' },
    { title: 'Actions', Component: ActionCell },
    { property: 'missing', title: 'Missing' },
    { property: 'user.name', title: 'User Name' },
  ] as any[];

  it('renders values with headers for columns with property and applies classes', () => {
    const { container } = render(
      <MobileCard columnDefinitions={columns} item={item} className="extra-class" />,
    );

    expect(container.firstChild).toHaveClass('extra-class');
    expect(screen.getByText('First Name')).toBeInTheDocument();
    expect(screen.getByText('John')).toBeInTheDocument();
    expect(screen.getByText('Age')).toBeInTheDocument();
    expect(screen.getByText('30')).toBeInTheDocument();
    expect(container.querySelectorAll('.cell-age').length).toBe(1);
    expect(screen.getByText('User Name')).toBeInTheDocument();
    expect(screen.getByText('Alice')).toBeInTheDocument();
  });

  it('renders custom Component for action cell and hides its header when property is missing', () => {
    render(<MobileCard columnDefinitions={columns} item={item} />);
    expect(screen.getByTestId('action-cell')).toHaveTextContent('Action-DoIt');
    expect(screen.getByTestId('action-cell')).toHaveAttribute('data-title', 'Actions');
    expect(screen.queryByText(/^Actions$/)).toBeNull();
  });

  it('renders fallback for missing property using en dash', () => {
    render(<MobileCard columnDefinitions={columns} item={item} />);
    expect(screen.getByText('–')).toBeInTheDocument();
  });
});
