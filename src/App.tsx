import { Route, Routes } from "react-router";
import Header from "./components/Header";
import Start from "./pages/Start";
import CreateQuestions from "./pages/CreateQuestions";
import { Bounce, ToastContainer } from "react-toastify";
import Questions from "./pages/Questions";
import EditQuestion from "./pages/EditQuestion";
import Modal from "react-modal";
Modal.setAppElement("#root");

const App = () => {
  // const [modalOpen, setModalOpen] = ;
  return (
    <div className="h-screen flex flex-col">
      <Header />
      <Routes>
        <Route path="/" element={<Start />} />
        <Route path="/create-questions" element={<CreateQuestions />} />
        <Route path="/questions" element={<Questions />} />
        <Route path="/edit-question/:id" element={<EditQuestion />} />
      </Routes>
      <ToastContainer
        position="bottom-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        className={"w-50"}
        toastClassName={"w-10"}
        pauseOnHover
        theme="colored"
        transition={Bounce}
      />
    </div>
  );
};

export default App;
