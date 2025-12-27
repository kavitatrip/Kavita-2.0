import "./App.css";
import Accordion from "./components/Accordion";
import ButtonClickDisplay from "./components/ButtonClickDisplay";
import CountDownTimer from "./components/CountDownTimer";
import CounterApp from "./components/CounterApp";
import CustomDropdown from "./components/CustomDropdown";
import DisplayIP from "./components/DisplayIP";
import Dropdown from "./components/Dropdown";
import Ecomm from "./components/Ecomm";
import FilteringInput from "./components/FilteringInput";
import Form from "./components/Form";
import ImagesCarousel from "./components/ImagesCarousel";
import LightDarkTheme from "./components/LightDarkTheme";
import { Modal } from "./components/Modal";
import OTPInput from "./components/OTPInput";
import Pagination from "./components/Pagination";
import PatientsRecords from "./components/PatientsRecords";
import PopOver from "./components/PopOver";
import Products from "./components/Products";
import ProductsList from "./components/ProductsList";
import SearchWithFilter from "./components/SearchWithFilter";
import StarComponent from "./components/StarComponent";
import TabComponent from "./components/TabComponent";
import Theme, { ThemeComponentProvider } from "./components/ThemeComponent";
import Timer from "./components/Timer";
// import TicTacToe from "./components/TicTacToe";
import TodoList from "./components/TodoList";
import TrafficLight from "./components/TrafficLight";
import WindowResizeComponent from "./components/WindowResizeComponent";
// import TrafficLight from "./components/TrafficLight";
import { CartProvider } from "./utilities/CartContext";
import { CounterProvider } from "./utilities/CounterContext";
import { ThemeProvider } from "./utilities/Theme-Context";

function App() {
  return (
    <>
      {/* <OTPInput /> */}
      {/* <DisplayIP /> */}
      {/* <TicTacToe /> */}

      <Pagination/>
      {/* <Dropdown /> */}
      {/* <FilteringInput /> */}
      {/* <CounterProvider>
        <CounterApp />
      </CounterProvider> */}
      {/* <TrafficLight /> */}
      {/* <Accordion /> */}
      {/* <Form /> */}
      {/* <CountDownTimer /> */}
      {/* <ThemeComponentProvider>
        <Theme/>
      </ThemeComponentProvider> */}
      {/* <ButtonClickDisplay /> */}
      {/* <CartProvider>
         <ProductsList />
      </CartProvider> */}
      {/* <TodoList /> */}
      {/* <ImagesCarousel /> */}
      {/* <CustomDropdown /> */}
      {/* <SearchWithFilter /> */}
      {/* <WindowResizeComponent /> */}
      {/* <TrafficLight /> */}
      {/* <Timer/>
     <CounterApp /> */}
      {/* <Timer/> */}
      {/* <PatientsRecords /> */}
      {/* <Modal /> */}
      {/* <TabComponent /> */}
      {/* <Products /> */}
      {/* <StarComponent starCount={10}/> */}
      {/* <Ecomm /> */}
      {/* <PopOver /> */}
      {/* <ThemeProvider>
        <LightDarkTheme />
      </ThemeProvider> */}
      {/* <Timer /> */}
    </>
  );
}

export default App;
