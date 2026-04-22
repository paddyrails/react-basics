# React Interview Questions

## Section 1: Questions

1. What is JSX and how does it differ from HTML?
2. What is the Virtual DOM and how does React use it?
3. What is the difference between `state` and `props`?
4. What are React hooks and why were they introduced?
5. Explain the `useState` hook with an example.
6. Explain the `useEffect` hook and its cleanup function.
7. What is the `useReducer` hook and when would you use it over `useState`?
8. What is `useRef` and what are its common use cases?
9. What is Context API and how does it solve prop drilling?
10. What is the difference between `useContext` and the `use` hook for consuming context?
11. What are controlled vs uncontrolled components?
12. What are React portals and when would you use them?
13. What is `forwardRef` and `useImperativeHandle`?
14. What is the difference between `useMemo` and `useCallback`?
15. What is React.memo and when should you use it?
16. What is the key prop and why is it important in lists?
17. What is React Router and how does client-side routing work?
18. What is the difference between `<Link>`, `<NavLink>`, and `<Navigate>`?
19. What are loaders and actions in React Router?
20. What is the `defer` function and `<Await>` component in React Router?
21. What is Redux and how does it differ from Context API?
22. What is Redux Toolkit and what problems does it solve?
23. What are slices, reducers, and actions in Redux Toolkit?
24. How do `useSelector` and `useDispatch` work in React-Redux?
25. What is the component lifecycle in functional components using hooks?
26. What are error boundaries and how do you handle errors in React?
27. What is code splitting and lazy loading in React?
28. What is StrictMode and what does it do?
29. What are custom hooks and when should you create one?
30. What is the difference between `<Outlet>` and `children` props for nested routing?

---

## Section 2: Questions and Answers

### 1. What is JSX and how does it differ from HTML?
JSX (JavaScript XML) is a syntax extension for JavaScript that lets you write HTML-like code inside JavaScript. It gets compiled to `React.createElement()` calls. Unlike HTML, JSX uses `className` instead of `class`, `htmlFor` instead of `for`, and all tags must be closed.

### 2. What is the Virtual DOM and how does React use it?
The Virtual DOM is a lightweight in-memory representation of the real DOM. When state changes, React creates a new Virtual DOM tree, diffs it with the previous one (reconciliation), and only updates the changed parts of the real DOM, making updates efficient.

### 3. What is the difference between `state` and `props`?
**Props** are read-only inputs passed from parent to child components. **State** is internal mutable data managed within a component. Props flow down, state is local. Changing state triggers a re-render.

### 4. What are React hooks and why were they introduced?
Hooks are functions that let you use state and other React features in functional components. They were introduced in React 16.8 to eliminate the need for class components and to make logic reuse easier through custom hooks.

### 5. Explain the `useState` hook with an example.
`useState` returns an array with the current state value and a setter function. React re-renders the component when the state is updated.
```jsx
const [count, setCount] = useState(0);
// setCount(count + 1) or setCount(prev => prev + 1)
```

### 6. Explain the `useEffect` hook and its cleanup function.
`useEffect` runs side effects after render. It takes a callback and a dependency array. The cleanup function (returned from the callback) runs before the next effect or on unmount.
```jsx
useEffect(() => {
  const timer = setInterval(() => {}, 1000);
  return () => clearInterval(timer); // cleanup
}, [dependency]);
```

### 7. What is the `useReducer` hook and when would you use it over `useState`?
`useReducer` manages complex state logic using a reducer function and dispatch. It returns `[state, dispatch]`. Use it when state transitions depend on previous state, involve multiple sub-values, or the logic is complex enough to benefit from a centralized reducer.

### 8. What is `useRef` and what are its common use cases?
`useRef` returns a mutable ref object (`{ current: value }`) that persists across renders without causing re-renders. Common uses: accessing DOM elements directly, storing previous values, and holding mutable values like timers.

### 9. What is Context API and how does it solve prop drilling?
Context API provides a way to share values across the component tree without passing props through every level. You create a context with `createContext`, provide it with `<Context.Provider>`, and consume it with `useContext` or `use`.

### 10. What is the difference between `useContext` and the `use` hook for consuming context?
`useContext` is the traditional hook for consuming context. The `use` hook (React 19+) can also consume context and additionally works with promises. `use` can be called conditionally, unlike `useContext`.

### 11. What are controlled vs uncontrolled components?
**Controlled**: Form element values are driven by React state via `value` and `onChange`. **Uncontrolled**: Form elements maintain their own internal state, accessed via `useRef`. Controlled gives React full control; uncontrolled is simpler for basic forms.

### 12. What are React portals and when would you use them?
Portals render children into a different DOM node outside the parent hierarchy using `createPortal(child, domNode)`. Use them for modals, tooltips, and overlays that need to visually break out of parent containers (e.g., overflow hidden).

### 13. What is `forwardRef` and `useImperativeHandle`?
`forwardRef` lets a component expose a DOM ref to its parent. `useImperativeHandle` customizes what the parent sees on that ref, exposing only specific methods instead of the entire DOM node.
```jsx
const Modal = forwardRef((props, ref) => {
  const dialog = useRef();
  useImperativeHandle(ref, () => ({ open: () => dialog.current.showModal() }));
  return <dialog ref={dialog}>...</dialog>;
});
```

### 14. What is the difference between `useMemo` and `useCallback`?
`useMemo` memoizes a computed **value** and recomputes only when dependencies change. `useCallback` memoizes a **function** reference. `useCallback(fn, deps)` is equivalent to `useMemo(() => fn, deps)`.

### 15. What is React.memo and when should you use it?
`React.memo` is a higher-order component that skips re-rendering if props haven't changed (shallow comparison). Use it for components that render often with the same props. Avoid premature use as it adds comparison overhead.

### 16. What is the key prop and why is it important in lists?
The `key` prop helps React identify which items changed, were added, or removed during reconciliation. Keys should be stable, unique identifiers (not array indices) to avoid incorrect reuse of component state.

### 17. What is React Router and how does client-side routing work?
React Router enables navigation between views without full page reloads. It intercepts link clicks, updates the URL using the History API, and renders the matching component — all on the client side.

### 18. What is the difference between `<Link>`, `<NavLink>`, and `<Navigate>`?
`<Link>` renders an anchor for navigation. `<NavLink>` extends `<Link>` with active state styling via `className` or `style` callbacks. `<Navigate>` is used for programmatic redirects (replaces `<Redirect>`).

### 19. What are loaders and actions in React Router?
**Loaders** fetch data before a route renders — the component uses `useLoaderData()` to access it. **Actions** handle form submissions and mutations via `<Form>`. Both run server-side logic tied to route definitions.

### 20. What is the `defer` function and `<Await>` component in React Router?
`defer` wraps loader data in a deferred object, allowing the page to render before all data is ready. `<Await>` resolves the deferred promise inside a `<Suspense>` boundary, showing a fallback while loading.
```jsx
export function loader() {
  return defer({ events: loadEvents() });
}
// In component: <Await resolve={events}>{(data) => <List data={data} />}</Await>
```

### 21. What is Redux and how does it differ from Context API?
Redux is a predictable state management library with a single store, actions, and reducers. Unlike Context, Redux has middleware support, devtools, and is optimized for frequent updates. Context is simpler but can cause unnecessary re-renders at scale.

### 22. What is Redux Toolkit and what problems does it solve?
Redux Toolkit (RTK) is the official recommended way to write Redux. It reduces boilerplate by providing `configureStore`, `createSlice`, and `createAsyncThunk`. It includes Immer for immutable updates and sensible defaults.

### 23. What are slices, reducers, and actions in Redux Toolkit?
A **slice** is a collection of reducer logic and actions for a single feature. **Reducers** specify how state changes in response to actions. **Actions** are objects with a `type` and optional `payload` — RTK auto-generates action creators from slice definitions.

### 24. How do `useSelector` and `useDispatch` work in React-Redux?
`useSelector(selectorFn)` extracts data from the Redux store state. `useDispatch()` returns the store's dispatch function to send actions. The component re-renders only when the selected state changes.

### 25. What is the component lifecycle in functional components using hooks?
- **Mount**: Component renders, `useEffect(() => {}, [])` runs once.
- **Update**: State/props change triggers re-render, `useEffect` runs if dependencies changed.
- **Unmount**: Cleanup functions from `useEffect` run.

### 26. What are error boundaries and how do you handle errors in React?
Error boundaries are class components that catch JavaScript errors in child component trees using `componentDidCatch` and `getDerivedStateFromError`. In React Router, you can use `errorElement` on routes. There is no hook equivalent yet.

### 27. What is code splitting and lazy loading in React?
Code splitting breaks the bundle into smaller chunks loaded on demand. `React.lazy()` dynamically imports components, and `<Suspense>` shows a fallback while the chunk loads, improving initial load performance.

### 28. What is StrictMode and what does it do?
`<StrictMode>` is a development-only wrapper that helps find bugs by double-invoking render functions, effects, and reducers. It warns about deprecated APIs and helps ensure components are resilient to future React changes.

### 29. What are custom hooks and when should you create one?
Custom hooks are functions starting with `use` that compose built-in hooks to extract reusable logic. Create one when multiple components share the same stateful logic (e.g., `useFetch`, `useLocalStorage`, `useDebounce`).

### 30. What is the difference between `<Outlet>` and `children` props for nested routing?
`<Outlet>` is a React Router component that renders the matched child route inside a parent layout. The `children` prop is the standard React composition pattern. `<Outlet>` is specifically for route nesting; `children` is for general component composition.

---

## Section 3: Implementation Checklist

| # | Topic | Implemented | Project |
|---|-------|:-----------:|---------|
| 1 | JSX and HTML differences | [ ] | |
| 2 | Virtual DOM understanding | [ ] | |
| 3 | State vs Props | [ ] | |
| 4 | React hooks basics | [ ] | |
| 5 | useState hook | [ ] | |
| 6 | useEffect hook with cleanup | [ ] | |
| 7 | useReducer hook | [ ] | context-api |
| 8 | useRef hook | [ ] | refs-portals |
| 9 | Context API | [ ] | context-api |
| 10 | useContext vs use hook | [ ] | context-api |
| 11 | Controlled vs uncontrolled components | [ ] | |
| 12 | React portals | [ ] | refs-portals |
| 13 | forwardRef and useImperativeHandle | [ ] | refs-portals |
| 14 | useMemo vs useCallback | [ ] | |
| 15 | React.memo | [ ] | |
| 16 | Key prop in lists | [ ] | context-api |
| 17 | React Router basics | [ ] | react-routing |
| 18 | Link, NavLink, Navigate | [ ] | react-routing |
| 19 | Loaders and actions | [ ] | react-routing-advanced |
| 20 | defer and Await | [ ] | react-routing-advanced |
| 21 | Redux basics | [ ] | redux-basics |
| 22 | Redux Toolkit | [ ] | redux-basics |
| 23 | Slices, reducers, actions | [ ] | redux-basics |
| 24 | useSelector and useDispatch | [ ] | redux-basics |
| 25 | Component lifecycle with hooks | [ ] | |
| 26 | Error boundaries | [ ] | react-routing-advanced |
| 27 | Code splitting and lazy loading | [ ] | |
| 28 | StrictMode | [ ] | |
| 29 | Custom hooks | [ ] | |
| 30 | Outlet vs children for nested routing | [ ] | react-routing-advanced |
