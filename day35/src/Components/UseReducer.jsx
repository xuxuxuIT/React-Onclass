import { useReducer } from "react";

const initState = {
  job: "",
  jobs: [],
};

const reducer = (state, action) => {
  switch (action.type) {
    case "SET_JOB":
      return {
        ...state,
        job: action.payload,
      };

    case "ADD_JOB":
      return {
        ...state,
        jobs: [...state.jobs, state.job],
        job: "",
      };

    case "DELETE_JOB": {
      const newJobs = [...state.jobs];
      newJobs.splice(action.payload, 1);

      return {
        ...state,
        jobs: newJobs,
      };
    }

    default:
      return state;
  }
};

function UseReducer() {
  const [state, dispatch] = useReducer(reducer, initState);

  const handleAdd = () => {
    if (state.job.trim() === "") return;

    dispatch({
      type: "ADD_JOB",
    });
  };

  return (
    <div style={{ padding: "0 20px" }}>
      <h3>Todo</h3>

      <input
        value={state.job}
        placeholder="Enter todo..."
        onChange={(e) =>
          dispatch({
            type: "SET_JOB",
            payload: e.target.value,
          })
        }
      />

      <button onClick={handleAdd}>Add</button>

      <ul>
        {state.jobs.map((job, index) => (
          <li key={index}>
            {job}
            <span
              onClick={() =>
                dispatch({
                  type: "DELETE_JOB",
                  payload: index,
                })
              }
              style={{
                cursor: "pointer",
                marginLeft: 10,
              }}
            >
              &times;
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UseReducer;
