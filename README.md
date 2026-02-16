# React Debugging Checkpoint

## 📌 Checkpoint Objective

The goal of this checkpoint was to debug a React application using the **React Developer Tools** browser extension.  
The task focused on identifying issues related to **props, state usage, and component behavior**, and resolving them using proper debugging techniques.

---

## ⚙️ Project Setup

1. Created a React application using:

```bash
npx create-react-app debug-app
```

2. Ran the application locally:

```bash
npm start
```

3. Installed the **React Developer Tools** extension in the browser.

---

## 🛠 Tools Used

- React (create-react-app)
- React Developer Tools (Chrome Extension)
- VS Code
- ESLint (built-in with React for warnings)
- Browser Developer Console

---

## 📂 Application Structure

The application consisted of two components:

```
App.js        → Parent component (manages state)
Profile.js    → Child component (receives props)
```

The `App` component stored user information in state and passed that data to the `Profile` component using props.

---

## 🐞 Issues Identified During Debugging

### Issue 1: Props Not Displaying in Child Component

#### 🔍 Observation

When running the application, the `Profile` component rendered without displaying the user's name and age.

#### 🧠 Investigation Using React Developer Tools

Using the **Components tab** in React Developer Tools, the component tree appeared as:

```
App
 └── Profile
```

The props received by `Profile` were:

```
username: "Mayra"
userage: 22
```

However, inside `Profile.js`, the component expected:

```jsx
props.name;
props.age;
```

#### ❗ Root Cause

There was a mismatch between the prop names passed from `App.js` and the prop names expected in `Profile.js`.

---

### ✅ Solution Implemented

Updated the prop names in `App.js` to match the expected values:

```jsx
<Profile name={user.name} age={user.age} />
```

After this correction, the data displayed correctly in the UI.

---

### Issue 2: ESLint Warning — Unused State Updater

#### 🔍 Warning Message

```
'setUser' is assigned a value but never used.
```

#### 🧠 Analysis

The `useState` hook was originally declared as:

```jsx
const [user, setUser] = useState({...});
```

But `setUser` was never used to update the state.  
This caused ESLint to flag it as an unused variable.

---

### ✅ Solution Implemented

Since the state was only being read and not modified, the unused updater function was removed:

```jsx
const [user] = useState({
  name: "Mayra",
  age: 22,
});
```

This resolved the warning while keeping the application's behavior unchanged.

---

## 🔎 Debugging Workflow Followed

1. Ran the application to observe unexpected behavior.
2. Opened **React Developer Tools** to inspect the component tree.
3. Checked props passed between components.
4. Compared expected vs actual prop values.
5. Corrected mismatched prop names.
6. Reviewed console warnings from ESLint.
7. Removed unused variables to clean up the code.
8. Verified application behavior after fixes.

---

## ✅ Final Result

After debugging:

- Props were passed correctly between components.
- No warnings remained in the console.
- Application displayed user information as expected.
- Codebase became cleaner and easier to maintain.

---

## 📚 Key Learnings

This checkpoint reinforced the importance of:

- Using **React Developer Tools** to inspect component hierarchy.
- Verifying props and state directly inside the React tree.
- Understanding how small naming mismatches can break UI behavior.
- Paying attention to ESLint warnings for better code quality.
- Following a structured debugging process instead of guessing.

---

## 🚀 Conclusion

Debugging is not only about fixing errors but also about:

- Improving code clarity
- Ensuring correct data flow
- Writing maintainable React applications

This exercise demonstrated how React Developer Tools can be used effectively to diagnose and resolve real-world issues.
