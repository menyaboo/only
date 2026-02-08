import MainPage from "@/pages/main";
import "./styles/main.scss"
import 'swiper/css';
import 'react-loading-skeleton/dist/skeleton.css'
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <MainPage />
    </QueryClientProvider>
  )
};

export default App;