// Simple universal store using native JavaScript
class Store {
  constructor() {
    this.state = { count: 0 };
    this.listeners = [];
  }

  subscribe(callback) {
    this.listeners.push(callback);
    return () => this.listeners = this.listeners.filter(l => l !== callback);
  }

  setState(newState) {
    this.state = { ...this.state, ...newState };
    this.listeners.forEach(callback => callback(this.state));
  }

  getState() {
    return this.state;
  }

  increment() {
    this.setState({ count: this.state.count + 1 });
  }
}

export const store = new Store();
