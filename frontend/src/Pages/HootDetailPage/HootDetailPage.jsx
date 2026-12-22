import * as hootService from "../../services/hootService";
import { useNavigate, useParams } from "react-router-dom";
import HootDetails from "../../Components/HootDetails/HootDetails";
import HootLongList from "../../Components/HootLongList/HootLongList";
import "./HootDetailPage.css";

const HootDetailsPage = ({ user, setUser, hoots, setHoots }) => {
  const { hootId } = useParams();
  const navigate = useNavigate();

  const handleAddHoot = async (newHootData) => {
    const createdHoot = await hootService.create(newHootData);
    console.log("New hoot created:", createdHoot);
    navigate("/");
  };

  return (
    <>
      <div className="hoot-detail-page">
        <HootDetails hootId={hootId} user={user} setUser={setUser} />
        <div className="seperator">
          If you dont know what to say, talk about your dawg
        </div>
        <HootLongList
          user={user}
          setUser={setUser}
          hoots={hoots}
          setHoots={setHoots}
          handleAddHoot={handleAddHoot}
        />
      </div>
    </>
  );
};

export default HootDetailsPage;
