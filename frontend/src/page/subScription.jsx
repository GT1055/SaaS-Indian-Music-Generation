import subscribeimage from "../assets/images/subscription/subscribe2.svg";
import Button from "../components/shared/button";
import PlanCard from "../components/subscription/planCard";
import PlanCardUnlimit from "../components/subscription/planCardUnlimit";
import PlanCardPro from "../components/subscription/planCardPro";
import { useState } from "react";

const SubScription = () => {
  const [isAnnual, setIsAnnual] = useState(true);
  return (
    <div className="p-4">
      <div className="my-10 flex flex-col gap-10 items-center justify-center">
        <h4 className="uppercase text-[40px]">Pricing</h4>
        <div className=" w-[300px] h-[70px] relative">
          <img src={subscribeimage} alt="" />
          <Button
            onClick={() => setIsAnnual(!isAnnual)}
            text={"Monthly"}
            className={`btn-primary p-4 px-6 !shadow-none absolute bottom-2 left-4 ${
              isAnnual ? "" : "!text-[#C1018C] !bg-[#F4F4F4] "
            }`}
          />
          <Button
            onClick={() => setIsAnnual(!isAnnual)}
            text={"Annual"}
            className={`btn-primary  p-4 px-6 !shadow-none absolute bottom-2 right-2 ${
              isAnnual ? "!text-[#C1018C] !bg-[#F4F4F4]" : " "
            }`}
          />
        </div>
        <div className="flex flex-wrap gap-4 w-full justify-center">
          <PlanCard />
          <PlanCardPro />
          <PlanCardUnlimit />
        </div>
      </div>
    </div>
  );
};

export default SubScription;
