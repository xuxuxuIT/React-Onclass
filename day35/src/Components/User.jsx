import { useContext } from "react";
import UserContext from "./UserContext";

function User() {
  //lay du lieu tu context

  const userName = useContext(UserContext);

  return (
    <div>
      <h3>Xin chao {userName}</h3>
    </div>
  );
}
export default User;
