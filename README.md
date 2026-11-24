# Tide Planner front end (demo)

The React (Vite) front end for the Tide Planner API. All names in it are made up.

## Run it

```
npm install
npm run dev
```

Then open http://localhost:5173.

## Acceptance check

| Check | Result |
| --- | --- |
| The list loads my tasks | Pass |
| Edit opens that task's values | Pass |
| Create shows with no refresh | Pass |
| Update changes only that card | Pass |
| Delete: Cancel keeps, OK removes | Pass |
| A delayed request shows "Loading tasks..." | Pass |
| A new user sees "No tasks yet." | Pass |
| A blank title shows Rails' error | Pass |
| A fake token shows the 401 message | Pass |
| A stopped API shows an error | Pass |
| One base URL, clean Console | Pass |
