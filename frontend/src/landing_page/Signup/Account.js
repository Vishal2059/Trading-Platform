import React, { useState } from "react";
import Signup from "./Signup";
import Login from "./Login";

function Account() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <div className="account-page">
      {/* Only this part toggles */}
      <div className="account-form-section">
        {showLogin ? (
          <Login setShowLogin={setShowLogin} />
        ) : (
          <Signup setShowLogin={setShowLogin} />
        )}
      </div>
    </div>
  );
}

export default Account;
