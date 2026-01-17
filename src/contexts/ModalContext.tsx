import {
  createContext,
  useContext,
  useState,
  type PropsWithChildren,
} from "react";

type ModalType = {
  modalOpen: Boolean;
  setModalOpen: (status: Boolean) => void;
  modalContent: React.ReactNode;
  setModalContent: (child: React.ReactNode) => void;
};

export const ModalContext = createContext<ModalType | undefined>({
  modalOpen: false,
  setModalOpen: (status) => {},
  modalContent: <></>,
  setModalContent: (child) => {},
});

export const ModalProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const [modalOpen, setModalOpen] = useState<Boolean>(false);
  const [modalContent, setModalContent] = useState<React.ReactNode>(<></>);
  return (
    <ModalContext.Provider
      value={{ modalOpen, setModalOpen, modalContent, setModalContent }}
    >
      {children}
    </ModalContext.Provider>
  );
};

export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useModal works only inside ModalProvider");
  }
  return context;
};
