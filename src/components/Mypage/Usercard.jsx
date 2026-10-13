import Avatar from "../../constants/Avatar";
import { useNavigate } from "react-router";
import React, { useContext } from "react";

import { StoreContext } from "../../contexts/StoreContext";
import { supabase } from "../../lib/supabase";

function Usercard() {
  const navigate = useNavigate();
  const { user } = useContext(StoreContext);

  return (
    <>
      <div className="userCard">
        <span className="userAvatar">
          <Avatar />
        </span>
        <span className="userNameDisplay">{user?.email}</span>
        <button
          onClick={async () => {
            await supabase.auth.signOut();
            navigate("/");
          }}
        >
          Çıkış Yap
        </button>
      </div>
    </>
  );
}

export default Usercard;
