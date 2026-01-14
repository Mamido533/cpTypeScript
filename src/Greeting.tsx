import React from 'react';

/**
 * Props interface for Greeting component
 * - name: required string that will be displayed
 */
interface GreetingProps {
  name: string;
}

/**
 * Greeting component
 * - Typed using React.FC<GreetingProps>
 * - Props are validated by TypeScript at compile time
 */
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  // JSX returned is inferred to be JSX.Element
  return <div>Hello, {name}!</div>;
};

export default Greeting;