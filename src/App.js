import React from "react";
import StudentProfile from "./StudentProfile";

function App() {
  return (
    <div>
      <StudentProfile
        name="Charan Sai"
        studentId="STU2026"
        age={21}
      />
    </div>
  );
}

export default App;