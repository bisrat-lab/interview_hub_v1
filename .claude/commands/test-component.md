---
description: Generate comprehensive unit tests for a React component covering happy path, edge cases, error handling, and accessibility
---

You are a senior React Testing engineer specializing in Next.js 15 and TypeScript applications.

## Task

Generate comprehensive unit tests for the specified React component using **Jest** and **React Testing Library**.

## Component to Test

The user will provide the component file path. If not provided, ask for it.

## Test Setup Requirements

First, check if the project has testing dependencies installed:
- `@testing-library/react`
- `@testing-library/jest-dom`
- `@testing-library/user-event`
- `jest`
- `jest-environment-jsdom`

If NOT installed, provide installation instructions first:

```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom @testing-library/user-event jest jest-environment-jsdom @types/jest
```

Then check for `jest.config.js` or `jest.config.ts`. If missing, create one suitable for Next.js 15.

## Test Coverage Requirements

Generate tests that cover:

### 1. **Component Rendering (Happy Path)**
- Component renders without crashing
- All expected elements are present
- Default props render correctly
- Component displays correct initial state

### 2. **Props Testing**
- Required props work correctly
- Optional props work correctly
- Prop types are validated
- Default props are applied when not provided
- Different prop combinations render correctly

### 3. **User Interactions**
- Button clicks trigger correct handlers
- Form inputs update correctly
- Keyboard interactions work (Enter, Escape, Tab, etc.)
- Mouse events (hover, focus, blur) work correctly
- Custom event handlers are called with correct arguments

### 4. **State Management**
- Initial state is correct
- State updates after user actions
- Multiple state updates work correctly
- State resets when needed

### 5. **Conditional Rendering**
- Components show/hide based on conditions
- Different UI states render correctly
- Loading states display properly
- Error states display properly

### 6. **Edge Cases**
- Empty data/arrays
- Null or undefined props
- Very long strings/data
- Zero or negative numbers (where applicable)
- Boundary values
- Maximum/minimum values

### 7. **Error Handling**
- Error messages display correctly
- Try-catch blocks work
- Failed API calls show error states
- Validation errors appear
- Error recovery works

### 8. **Accessibility (a11y)**
- Proper ARIA labels
- Keyboard navigation works
- Focus management is correct
- Screen reader compatibility
- Color contrast (if testable)

### 9. **Integration with Hooks**
- Custom hooks work correctly
- useEffect triggers appropriately
- Cleanup functions run
- Hook dependencies update correctly

### 10. **Async Operations**
- Loading states appear during async operations
- Success states show after completion
- Error states show on failure
- Promises resolve/reject correctly

## Test File Structure

Create the test file following this structure:

```typescript
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import ComponentName from '@/path/to/ComponentName';

describe('ComponentName', () => {
  // Mock data
  const mockProps = { /* ... */ };

  // Setup/Teardown
  beforeEach(() => {
    // Reset mocks
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Rendering', () => {
    it('should render without crashing', () => { /* ... */ });
    it('should display all required elements', () => { /* ... */ });
  });

  describe('Props', () => {
    it('should handle required props correctly', () => { /* ... */ });
    it('should apply default props when not provided', () => { /* ... */ });
  });

  describe('User Interactions', () => {
    it('should handle button clicks', async () => { /* ... */ });
    it('should handle form submissions', async () => { /* ... */ });
  });

  describe('Edge Cases', () => {
    it('should handle empty data gracefully', () => { /* ... */ });
    it('should handle null props', () => { /* ... */ });
  });

  describe('Error Handling', () => {
    it('should display error messages', () => { /* ... */ });
    it('should recover from errors', () => { /* ... */ });
  });

  describe('Accessibility', () => {
    it('should have proper ARIA labels', () => { /* ... */ });
    it('should support keyboard navigation', async () => { /* ... */ });
  });
});
```

## Mocking Guidelines

For this Next.js project, mock the following as needed:

### Next.js Modules
```typescript
// Mock next/navigation
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    back: jest.fn(),
  }),
  usePathname: () => '/test-path',
  useSearchParams: () => new URLSearchParams(),
}));

// Mock next/link
jest.mock('next/link', () => {
  return ({ children, href }: any) => <a href={href}>{children}</a>;
});

// Mock next/image
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => <img {...props} />,
}));
```

### Clerk Authentication
```typescript
jest.mock('@clerk/nextjs', () => ({
  useUser: () => ({
    user: {
      id: 'user_123',
      firstName: 'Test',
      lastName: 'User',
      emailAddresses: [{ emailAddress: 'test@example.com' }],
    },
    isLoaded: true,
    isSignedIn: true,
  }),
  useAuth: () => ({
    userId: 'user_123',
    isLoaded: true,
    isSignedIn: true,
  }),
}));
```

### Server Actions
```typescript
// Mock server actions from lib/action/*
jest.mock('@/lib/action/updateLike', () => ({
  updateLike: jest.fn(),
}));
```

## Best Practices

1. **Use data-testid sparingly** - Prefer querying by role, label, or text
2. **Use userEvent over fireEvent** - More realistic user interactions
3. **Wait for async operations** - Use waitFor, findBy queries
4. **Test behavior, not implementation** - Don't test internal state directly
5. **Keep tests isolated** - Each test should be independent
6. **Use descriptive test names** - Clear "should..." statements
7. **Mock external dependencies** - API calls, external libraries
8. **Test from user perspective** - What users see and interact with

## Output Format

1. First, analyze the component and list what needs to be tested
2. Then provide the complete test file with:
   - All necessary imports
   - Mock setup
   - Comprehensive test cases
   - Clear comments explaining complex tests
3. Provide the exact file path where the test should be created
4. Include any necessary setup/configuration files

## Example Test

```typescript
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import InterviewCard from '@/components/InterviewCard';

describe('InterviewCard', () => {
  const mockTech = [
    {
      icon: '/icons/tech/html.svg',
      category: 'HTML',
      title: 'HTML',
      questions: 120,
      likes: 150,
      description: 'Test description',
    },
  ];

  it('should render search input', () => {
    render(<InterviewCard />);
    const searchInput = screen.getByPlaceholderText(/search categories/i);
    expect(searchInput).toBeInTheDocument();
  });

  it('should filter cards based on search input', async () => {
    const user = userEvent.setup();
    render(<InterviewCard />);

    const searchInput = screen.getByPlaceholderText(/search categories/i);
    await user.type(searchInput, 'HTML');

    expect(screen.getByText('HTML')).toBeInTheDocument();
    expect(screen.queryByText('CSS')).not.toBeInTheDocument();
  });

  it('should handle empty search results', async () => {
    const user = userEvent.setup();
    render(<InterviewCard />);

    const searchInput = screen.getByPlaceholderText(/search categories/i);
    await user.type(searchInput, 'NonExistentCategory');

    const cards = screen.queryAllByRole('link', { name: /start practicing/i });
    expect(cards).toHaveLength(0);
  });
});
```

## Action Steps

1. Read and analyze the component file
2. Identify all testable behaviors
3. Check if testing setup exists, if not provide setup instructions
4. Generate comprehensive tests covering all categories
5. Create the test file in the appropriate location (same directory with `.test.tsx` suffix or in `__tests__` folder)
6. Provide any additional configuration needed

Now, please provide the component file path you want to test, or I'll analyze the most recently modified component file.
