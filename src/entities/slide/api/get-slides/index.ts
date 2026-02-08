import {Slide} from "../../model";
import slideListData from "../../mock/data.json";
import {delay} from "@/shared";
import {useQuery} from "@tanstack/react-query";

const getSlides = async (): Promise<Slide[]> => {
  await delay(1000);
  return slideListData as Slide[];
};

const useGetSlides = () => {
  return useQuery<Slide[]>({
    queryKey: ["slides"],
    queryFn: getSlides,
    staleTime: 5 * 60 * 1000,
  });
};

export {
  useGetSlides
};
