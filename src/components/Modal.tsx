import clsx from "clsx";
import { useModal } from "../contexts/ModalContext";

const Modal = () => {
  const { modalContent, modalOpen } = useModal();
  return (
    <div
      className={clsx(
        "w-full h-full bg-black/30 fixed z-10 flex justify-center items-center",
        {
          hidden: !modalOpen,
        },
      )}
    >
      {modalContent}
    </div>
  );
};

export default Modal;
