import React from 'react';
import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';

import EmailSupportError from '../index';

vi.mock('#web-components/components/Typography', () => ({
  __esModule: true,
  default: ({ variant, className, children }: any) => (
    <span data-xpath="typo" data-variant={variant} className={className}>
      {children}
    </span>
  ),
}));

vi.mock('#web-components/components/LinkMail', () => ({
  __esModule: true,
  default: ({ email, subject, body }: any) => (
    <a href="/test/href" data-xpath="linkmail" data-email={email} data-subject={subject} data-body={body}>
      LinkMail
    </a>
  ),
}));

describe('EmailSupportError', () => {
  it('renders description and passes formatted mail body with encoded error data to LinkMail', () => {
    render(
      <EmailSupportError
        description="Contact support"
        errorData={[
          { name: 'Trace', value: '123' },
          { name: 'User', value: 'john' },
        ]}
        mail={{ email: 'help@acme.com', subject: 'Support', body: 'Body' }}
      />,
    );

    const typo = screen.getByTestId('typo');
    expect(typo).toHaveAttribute('data-variant', 'textSmallCompact');
    expect(typo).toHaveTextContent('Contact support');

    const link = screen.getByTestId('linkmail');
    expect(link).toHaveAttribute('data-email', 'help@acme.com');
    expect(link).toHaveAttribute('data-subject', 'Support');
    expect(link).toHaveAttribute(
      'data-body',
      'Body %0D%0ATrace: 123,%0D%0AUser: john',
    );
  });

  it('handles empty errorData', () => {
    render(
      <EmailSupportError
        description="No details"
        errorData={[]}
        mail={{ email: 'x@y', subject: 'Subj', body: 'Body' }}
      />,
    );
    expect(screen.getByTestId('linkmail')).toHaveAttribute('data-body', 'Body ');
  });
});
