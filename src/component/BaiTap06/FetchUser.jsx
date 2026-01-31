import React, { useReducer, useEffect } from "react";
import "./FetchUser.css";
 
const initialState = {
  status: "idle",  
  data: [],
  error: null,
};
 
function fetchReducer(state, action) {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, status: "loading", error: null };
    case "FETCH_SUCCESS":
      return { ...state, status: "success", data: action.payload };
    case "FETCH_ERROR":
      return { ...state, status: "error", error: action.payload };
    default:
      return state;
  }
}

const FetchUser = () => {
  const [state, dispatch] = useReducer(fetchReducer, initialState);

  const fetchData = async () => {
    dispatch({ type: "FETCH_START" });

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
      );
      if (!response.ok) throw new Error("Không thể lấy dữ liệu từ server!");

      const data = await response.json(); 
      setTimeout(() => {
        dispatch({ type: "FETCH_SUCCESS", payload: data });
      }, 1000);
    } catch (err) {
      dispatch({ type: "FETCH_ERROR", payload: err.message });
    }
  };

  useEffect(() => {
    fetchData();
  }, []);
 
  return (
    <div className="user-container">
      <h2>Bài tập 06</h2>

      {state.status === "loading" && (
        <div className="status loading">
          <div className="spinner"></div> Đang tải dữ liệu...
        </div>
      )}

      {state.status === "error" && (
        <div className="status error">
          <p>Lỗi: {state.error}</p>
          <button className="retry-btn" onClick={fetchData}>
            Thử lại (Retry)
          </button>
        </div>
      )}

      {state.status === "success" && (
        <ul className="user-list">
          {state.data.map((user) => (
            <li key={user.id} className="user-item">
              <strong>{user.name}</strong>
              <span>{user.email}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default FetchUser;
