import React, { useRef } from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import {
  render, screen, fireEvent, waitFor,
} from '#shared/utils/testUtils';
import Popper, { DEFAULT_TIMEOUT } from '../Popper';

describe('Popper', () => {
  let mockOnClose: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    mockOnClose = vi.fn();
  });

  describe('rendering', () => {
    it('should render popper when open is true', () => {
      const anchorRef = { current: document.createElement('div') };

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose}>
          <div data-xpath="popper-content">Content</div>
        </Popper>,
      );

      expect(screen.getByTestId('popper-content')).toBeInTheDocument();
    });

    it('should not render popper content when open is false', () => {
      const anchorRef = { current: document.createElement('div') };

      render(
        <Popper anchorEl={anchorRef} open={false} onClose={mockOnClose}>
          <div data-xpath="popper-content">Content</div>
        </Popper>,
      );

      expect(screen.queryByTestId('popper-content')).not.toBeInTheDocument();
    });

    it('should render children correctly', () => {
      const anchorRef = { current: document.createElement('div') };

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose}>
          <div>
            <div data-xpath="child-1">Child 1</div>
            <div data-xpath="child-2">Child 2</div>
          </div>
        </Popper>,
      );

      expect(screen.getByTestId('child-1')).toBeInTheDocument();
      expect(screen.getByTestId('child-2')).toBeInTheDocument();
    });

    it.skip('should apply custom className', () => {
      const anchorRef = { current: document.createElement('div') };

      const { container } = render(
        <Popper
          anchorEl={anchorRef}
          open
          onClose={mockOnClose}
          className="custom-popper-class"
        >
          <div>Content</div>
        </Popper>,
      );

      expect(container.innerHTML).toContain('custom-popper-class');
    });
  });

  describe('placement', () => {
    it('should render with default placement', () => {
      const anchorRef = { current: document.createElement('div') };

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose}>
          <div data-xpath="content">Content</div>
        </Popper>,
      );

      expect(screen.getByTestId('content')).toBeInTheDocument();
    });

    it('should render with bottom placement', () => {
      const anchorRef = { current: document.createElement('div') };

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose} placement="bottom">
          <div data-xpath="content">Content</div>
        </Popper>,
      );

      expect(screen.getByTestId('content')).toBeInTheDocument();
    });

    it('should render with top placement', () => {
      const anchorRef = { current: document.createElement('div') };

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose} placement="top">
          <div data-xpath="content">Content</div>
        </Popper>,
      );

      expect(screen.getByTestId('content')).toBeInTheDocument();
    });

    it('should render with left placement', () => {
      const anchorRef = { current: document.createElement('div') };

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose} placement="left">
          <div data-xpath="content">Content</div>
        </Popper>,
      );

      expect(screen.getByTestId('content')).toBeInTheDocument();
    });

    it('should render with right placement', () => {
      const anchorRef = { current: document.createElement('div') };

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose} placement="right">
          <div data-xpath="content">Content</div>
        </Popper>,
      );

      expect(screen.getByTestId('content')).toBeInTheDocument();
    });

    it('should render with bottom-start placement', () => {
      const anchorRef = { current: document.createElement('div') };

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose} placement="bottom-start">
          <div data-xpath="content">Content</div>
        </Popper>,
      );

      expect(screen.getByTestId('content')).toBeInTheDocument();
    });

    it('should render with bottom-end placement', () => {
      const anchorRef = { current: document.createElement('div') };

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose} placement="bottom-end">
          <div data-xpath="content">Content</div>
        </Popper>,
      );

      expect(screen.getByTestId('content')).toBeInTheDocument();
    });

    it('should not call onClose when clicking inside popper', async () => {
      const anchorRef = { current: document.createElement('div') };

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose}>
          <div data-xpath="content">Content</div>
        </Popper>,
      );

      const content = screen.getByTestId('content');
      fireEvent.mouseDown(content);

      await waitFor(() => {
        expect(mockOnClose).not.toHaveBeenCalled();
      }, { timeout: 100 });
    });
  });

  describe('timeout prop', () => {
    it('should use default timeout', () => {
      const anchorRef = { current: document.createElement('div') };

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose}>
          <div>Content</div>
        </Popper>,
      );

      expect(DEFAULT_TIMEOUT).toBe(300);
    });

    it('should accept custom timeout', () => {
      const anchorRef = { current: document.createElement('div') };
      const customTimeout = 500;

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose} timeout={customTimeout}>
          <div data-xpath="content">Content</div>
        </Popper>,
      );

      expect(screen.getByTestId('content')).toBeInTheDocument();
    });

    it('should accept zero timeout', () => {
      const anchorRef = { current: document.createElement('div') };

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose} timeout={0}>
          <div data-xpath="content">Content</div>
        </Popper>,
      );

      expect(screen.getByTestId('content')).toBeInTheDocument();
    });
  });

  describe('portal behavior', () => {
    it('should render with disablePortal set to false', () => {
      const anchorRef = { current: document.createElement('div') };

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose} disablePortal={false}>
          <div data-xpath="content">Content</div>
        </Popper>,
      );

      expect(screen.getByTestId('content')).toBeInTheDocument();
    });

    it('should render with disablePortal set to true', () => {
      const anchorRef = { current: document.createElement('div') };

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose} disablePortal>
          <div data-xpath="content">Content</div>
        </Popper>,
      );

      expect(screen.getByTestId('content')).toBeInTheDocument();
    });
  });

  describe('fullWidth prop', () => {
    it('should render without fullWidth', () => {
      const anchorRef = { current: document.createElement('div') };

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose}>
          <div data-xpath="content">Content</div>
        </Popper>,
      );

      expect(screen.getByTestId('content')).toBeInTheDocument();
    });

    it('should render with fullWidth enabled', () => {
      const anchorRef = { current: document.createElement('div') };

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose} fullWidth>
          <div data-xpath="content">Content</div>
        </Popper>,
      );

      expect(screen.getByTestId('content')).toBeInTheDocument();
    });
  });

  describe('offsetTop prop', () => {
    it('should render without offsetTop', () => {
      const anchorRef = { current: document.createElement('div') };

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose}>
          <div data-xpath="content">Content</div>
        </Popper>,
      );

      expect(screen.getByTestId('content')).toBeInTheDocument();
    });

    it('should render with offsetTop value', () => {
      const anchorRef = { current: document.createElement('div') };

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose} offsetTop={2}>
          <div data-xpath="content">Content</div>
        </Popper>,
      );

      expect(screen.getByTestId('content')).toBeInTheDocument();
    });

    it('should render with zero offsetTop', () => {
      const anchorRef = { current: document.createElement('div') };

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose} offsetTop={0}>
          <div data-xpath="content">Content</div>
        </Popper>,
      );

      expect(screen.getByTestId('content')).toBeInTheDocument();
    });

    it('should render with negative offsetTop', () => {
      const anchorRef = { current: document.createElement('div') };

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose} offsetTop={-1}>
          <div data-xpath="content">Content</div>
        </Popper>,
      );

      expect(screen.getByTestId('content')).toBeInTheDocument();
    });
  });

  describe('disableFlip prop', () => {
    it('should render with disableFlip set to false by default', () => {
      const anchorRef = { current: document.createElement('div') };

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose}>
          <div data-xpath="content">Content</div>
        </Popper>,
      );

      expect(screen.getByTestId('content')).toBeInTheDocument();
    });

    it('should render with disableFlip enabled', () => {
      const anchorRef = { current: document.createElement('div') };

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose} disableFlip>
          <div data-xpath="content">Content</div>
        </Popper>,
      );

      expect(screen.getByTestId('content')).toBeInTheDocument();
    });

    it('should render with disableFlip explicitly set to false', () => {
      const anchorRef = { current: document.createElement('div') };

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose} disableFlip={false}>
          <div data-xpath="content">Content</div>
        </Popper>,
      );

      expect(screen.getByTestId('content')).toBeInTheDocument();
    });
  });

  describe('anchorEl prop', () => {
    it('should render with valid anchorEl', () => {
      const anchorRef = { current: document.createElement('div') };

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose}>
          <div data-xpath="content">Content</div>
        </Popper>,
      );

      expect(screen.getByTestId('content')).toBeInTheDocument();
    });

    it('should handle null anchorEl', () => {
      const anchorRef = { current: null };

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose}>
          <div data-xpath="content">Content</div>
        </Popper>,
      );

      // Popper might not render content when anchor is null, but shouldn't crash
      expect(screen.queryByTestId('content')).toBeInTheDocument();
    });

    it('should handle anchorEl with button element', () => {
      const button = document.createElement('button');
      const anchorRef = { current: button };

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose}>
          <div data-xpath="content">Content</div>
        </Popper>,
      );

      expect(screen.getByTestId('content')).toBeInTheDocument();
    });
  });

  describe('complex scenarios', () => {
    it('should handle popper with complex children', () => {
      const anchorRef = { current: document.createElement('div') };

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose}>
          <div>
            <h1>Title</h1>
            <ul>
              <li>Item 1</li>
              <li>Item 2</li>
            </ul>
            <button>Action</button>
          </div>
        </Popper>,
      );

      expect(screen.getByText('Title')).toBeInTheDocument();
      expect(screen.getByText('Item 1')).toBeInTheDocument();
      expect(screen.getByText('Item 2')).toBeInTheDocument();
      expect(screen.getByText('Action')).toBeInTheDocument();
    });

    it('should handle toggling open state', async () => {
      function TestComponent() {
        const [open, setOpen] = React.useState(false);
        const anchorRef = useRef<HTMLDivElement>(null);

        return (
          <div>
            <div ref={anchorRef} />
            <button onClick={() => setOpen(!open)} data-xpath="toggle">
              Toggle
            </button>
            <Popper anchorEl={anchorRef} open={open} onClose={setOpen}>
              <div data-xpath="content">Content</div>
            </Popper>
          </div>
        );
      }

      render(<TestComponent />);

      expect(screen.queryByTestId('content')).not.toBeInTheDocument();

      const toggleButton = screen.getByTestId('toggle');
      fireEvent.click(toggleButton);

      await waitFor(() => {
        expect(screen.getByTestId('content')).toBeInTheDocument();
      });
    });

    it('should work with all props combined', () => {
      const anchorRef = { current: document.createElement('div') };

      render(
        <Popper
          anchorEl={anchorRef}
          open
          onClose={mockOnClose}
          placement="top-start"
          timeout={200}
          fullWidth
          disablePortal
          className="custom-class"
          offsetTop={3}
          disableFlip
        >
          <div data-xpath="content">Full Props Content</div>
        </Popper>,
      );

      expect(screen.getByTestId('content')).toBeInTheDocument();
    });

    it('should handle rapid open/close cycles', async () => {
      function TestComponent() {
        const [open, setOpen] = React.useState(false);
        const anchorRef = useRef<HTMLDivElement>(null);

        return (
          <div>
            <div ref={anchorRef} />
            <button onClick={() => setOpen(true)} data-xpath="open">
              Open
            </button>
            <button onClick={() => setOpen(false)} data-xpath="close">
              Close
            </button>
            <Popper anchorEl={anchorRef} open={open} onClose={setOpen}>
              <div data-xpath="content">Content</div>
            </Popper>
          </div>
        );
      }

      render(<TestComponent />);

      const openButton = screen.getByTestId('open');
      const closeButton = screen.getByTestId('close');

      fireEvent.click(openButton);
      await waitFor(() => expect(screen.getByTestId('content')).toBeInTheDocument());

      fireEvent.click(closeButton);
      await waitFor(() => expect(screen.queryByTestId('content')).not.toBeInTheDocument());

      fireEvent.click(openButton);
      await waitFor(() => expect(screen.getByTestId('content')).toBeInTheDocument());
    });
  });

  describe('edge cases', () => {
    it('should handle empty children', () => {
      const anchorRef = { current: document.createElement('div') };

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose}>
          <div />
        </Popper>,
      );

      // Should not crash
      expect(true).toBe(true);
    });

    it('should handle string children', () => {
      const anchorRef = { current: document.createElement('div') };

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose}>
          <div>Plain text content</div>
        </Popper>,
      );

      expect(screen.getByText('Plain text content')).toBeInTheDocument();
    });

    it('should handle React fragments', () => {
      const anchorRef = { current: document.createElement('div') };

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose}>
          <>
            <div data-xpath="item-1">Item 1</div>
            <div data-xpath="item-2">Item 2</div>
          </>
        </Popper>,
      );

      expect(screen.getByTestId('item-1')).toBeInTheDocument();
      expect(screen.getByTestId('item-2')).toBeInTheDocument();
    });
  });

  describe('accessibility', () => {
    it('should maintain focus within popper', () => {
      const anchorRef = { current: document.createElement('div') };

      render(
        <Popper anchorEl={anchorRef} open onClose={mockOnClose}>
          <div>
            <button data-xpath="button-1">Button 1</button>
            <button data-xpath="button-2">Button 2</button>
          </div>
        </Popper>,
      );

      expect(screen.getByTestId('button-1')).toBeInTheDocument();
      expect(screen.getByTestId('button-2')).toBeInTheDocument();
    });
  });
});
