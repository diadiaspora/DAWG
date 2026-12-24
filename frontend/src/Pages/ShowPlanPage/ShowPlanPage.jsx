import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import * as planService from "../../services/planService";
import PlanWhereForm from "../../Components/PlanWhereForm/PlanWhereForm.jsx";
import PlanFlightForm from "../../Components/PlanFlightForm/PlanFlightForm.jsx";
import PlanBasicUpdate from "../../Components/PlanBasicUpdate/PlanBasicUpdate.jsx";
import GoogleDrive from "../../Components/GoogleDrive/GoogleDrive.jsx";
import "./ShowPlanPage.css";

export default function ShowPlanPage({ user, profile }) {
  const { id } = useParams();
  const [plan, setPlan] = useState(null);

  useEffect(() => {
    async function fetchPlan() {
      try {
        const planData = await planService.show(id);
        setPlan(planData);
      } catch (err) {
        console.error(err);
      }
    }

    fetchPlan();
  }, [id]);

  if (!plan) {
    return <div>Loading...</div>;
  }


return (
  <main className="show-plan-page">
    <section className="show-plan-content">
      <PlanBasicUpdate plan={plan} setPlan={setPlan} />

      <div className="show-plan-forms">
        <PlanWhereForm plan={plan} setPlan={setPlan} />

        <PlanFlightForm plan={plan} setPlan={setPlan} />
      </div>
    </section>
    <div
      className="seperator"
      style={{ width: "1080px", margin: "0 auto", marginBottom: "24px" }}
    >
      Important Travel Documents
    </div>
    <div
      className="seperator-mobile"
      style={{ marginTop: "0px", marginBottom: "16px" }}
    >
      If you dont know what to say,<br></br> say something about your dawg
    </div>
    <GoogleDrive />
  </main>
);

}
