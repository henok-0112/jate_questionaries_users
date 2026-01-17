import { useEffect, useState } from "react";
import { PrimaryInput } from "../components/Inputs";
import type { Question } from "../models/Question";
import { Api } from "../config/api";
import { toast } from "react-toastify";
import { AxiosError } from "axios";
import { PrimaryButton } from "../components/Buttons";
import { FaChevronLeft, FaChevronRight, FaSearch } from "react-icons/fa";
import QuestionItem from "../components/QuestionItem";
import ReactPaginate from "react-paginate";
import { ButtonRouterLink } from "../components/Links";
import clsx from "clsx";
import { useModal } from "../contexts/ModalContext";

const Questions = () => {
  const [questions, setQuestions] = useState<Question[]>([
    {
      id: 9,
      question: "alksdjfl;",
      answer: "asd;flkjasdlfkj",
      createdAt: "2026-01-17T09:08:24.000Z",
      updatedAt: "2026-01-17T09:08:24.000Z",
    },
    {
      id: 4,
      question: "laskdjflaksdjf",
      answer: "asdf;klasdlfjk",
      createdAt: "2026-01-17T09:08:02.000Z",
      updatedAt: "2026-01-17T09:08:02.000Z",
    },
    {
      id: 20,
      question: "kasdfljksdf",
      answer: "aslfkjsldfj",
      createdAt: "2026-01-17T09:09:08.000Z",
      updatedAt: "2026-01-17T09:09:08.000Z",
    },
    {
      id: 13,
      question: "kasjdflkj",
      answer: "asdlkfjsldfkj",
      createdAt: "2026-01-17T09:08:41.000Z",
      updatedAt: "2026-01-17T09:08:41.000Z",
    },
    {
      id: 14,
      question: "ljkasdlfjk",
      answer: "asldfkjsldkfj",
      createdAt: "2026-01-17T09:08:45.000Z",
      updatedAt: "2026-01-17T09:08:45.000Z",
    },
    {
      id: 17,
      question: "lkaslfj",
      answer: "asldfkjsdlfj",
      createdAt: "2026-01-17T09:08:57.000Z",
      updatedAt: "2026-01-17T09:08:57.000Z",
    },
    {
      id: 6,
      question: "aklsdfj;lasdf",
      answer: "as;ldfjkasdlfjk",
      createdAt: "2026-01-17T09:08:11.000Z",
      updatedAt: "2026-01-17T09:08:11.000Z",
    },
    {
      id: 1,
      question: "What is your name?",
      answer: "jasldkfj;lasdjf",
      createdAt: "2026-01-17T09:07:50.000Z",
      updatedAt: "2026-01-17T09:07:50.000Z",
    },
    {
      id: 5,
      question: "alskdjlaskdjf",
      answer: "asldkfjas;ldkfj",
      createdAt: "2026-01-17T09:08:05.000Z",
      updatedAt: "2026-01-17T09:08:05.000Z",
    },
    {
      id: 11,
      question: "jkasdflkj",
      answer: "asd;lkfjas;ld",
      createdAt: "2026-01-17T09:08:31.000Z",
      updatedAt: "2026-01-17T09:08:31.000Z",
    },
  ]);
  const [showAnswer, setShowAnswer] = useState<Boolean>(false);
  const [selectedQuestion, setSelectedQuestion] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [asked, setAsked] = useState<Number[]>([]);

  const { setModalOpen, setModalContent } = useModal();

  const getQuestions = async () => {
    const response = await Api.get(`/questions/get-random-questions`);
    setQuestions(response.data.data);
  };

  useEffect(() => {
    getQuestions();
  }, []);

  return (
    <main className="px-2 flex-1 flex flex-col gap-4 overflow-hidden py-4">
      <div className="flex justify-between items-center px-2">
        <div>
          <p className="text-primary ">ጥያቄዎች</p>
          <p className="text-primary">{selectedQuestion + 1}-10</p>
        </div>
        <div>
          <p>ውጤት</p>
          <p>{score}/10</p>
        </div>
        <p className="px-2 py-1 bg-primary/30 rounded-md shadow-md shadow-black/30">
          <span>00:00</span>
        </p>
      </div>
      <div className="overflow-y-scroll flex-1 flex flex-col justify-around items-center gap-5 overflow-hidden">
        <div className="flex flex-col flex-1 justify-center items-center gap-5">
          <p>{questions[selectedQuestion].question}</p>
        </div>
        <PrimaryButton
          onClick={() => {
            setShowAnswer(true);
          }}
        >
          መልስ
        </PrimaryButton>
        <div
          className={clsx(
            "w-full flex flex-1 justify-center items-center flex-col gap-3",
            { hidden: !showAnswer },
          )}
        >
          <p className="text-center">{questions[selectedQuestion].answer}</p>
          <div className="flex w-full justify-around">
            <PrimaryButton
              className="bg-green-600!"
              onClick={() => {
                setShowAnswer(false);
                setSelectedQuestion(() => selectedQuestion + 1);
                setScore(() => score + 1);
              }}
            >
              ትክክል
            </PrimaryButton>
            <PrimaryButton
              className="bg-red-600!"
              onClick={() => {
                if (selectedQuestion == 9) {
                  setModalOpen(true);
                  setModalContent(`your score is ${score}`);
                }
                setShowAnswer(false);
                setAsked((askedPrev) => [
                  ...askedPrev,
                  questions[selectedQuestion].id,
                ]);
                setSelectedQuestion(() => selectedQuestion + 1);
              }}
            >
              ስህተት
            </PrimaryButton>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Questions;
