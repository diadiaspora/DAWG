import Header from "../../Components/Header/Header.jsx";
import "./FlyPage.css";

export default function FlyPage({ user, setUser }) {
  return (
    <section className="home">
      <div className="page-container">
        <div className="header-wrapper">
          <Header user={user} setUser={setUser} />
        </div>
      </div>

      <div className="wide-fly">
       
        <div id="tpwl-tickets"></div>
      </div>
    </section>
  );
}
