import { createContext, useState } from "react";

type ModalType = {
  modalOpen: Boolean;
  setModalOpen: (status: Boolean) => void;
};

const ModalContext = createContext({});

const ModalProvider = () => {
  const [modalOpen, setModalOpen] = useState<Boolean>(false);
  const [modalContent, setModalContent] = useState<React.ReactNode>(<></>);
  return <ModalContext.Provider value={{}}></ModalContext.Provider>;
};
