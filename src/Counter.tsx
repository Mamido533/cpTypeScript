import React, { Component, type JSX } from 'react';

/**
 * State interface for Counter component
 * - count: number keeps the current count
 */
interface CounterState {
  count: number;
}

/**
 * Counter class component
 * - No props, so use {} for Props generic parameter
 * - State typed with CounterState
 */
class Counter extends Component<{}, CounterState> {
  // Initialize state with proper typing
  state: CounterState = {
    count: 0,
  };

  /**
   * increment
   * - Arrow function preserves `this` binding
   * - Returns void (no return value)
   * - Uses functional setState to avoid stale reads
   */
  increment = (): void => {
    this.setState(prevState => ({ count: prevState.count + 1 }));
  };

  /**
   * render
   * - Explicitly returns JSX.Element
   * - Keep return and JSX on same line to avoid accidental early returns
   */
  render(): JSX.Element {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;