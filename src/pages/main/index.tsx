import MainPageLayout from "./layout";
import {ReactNode} from "react";
import {Slider} from "@/widget/slider";

const MainPage = (): ReactNode => {
  return (
    <MainPageLayout>
      <Slider />
    </MainPageLayout>
  );
};

export default MainPage;