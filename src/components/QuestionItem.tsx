import { FaChevronDown } from "react-icons/fa";
import { PrimaryButton } from "./Buttons";
import { useRef, useState } from "react";
import clsx from "clsx";
import type { Question } from "../models/Question";
import { ButtonRouterLink } from "./Links";

const QuestionItem = ({ question }: { question: Question }) => {
  const [showAnswer, setShowAnswer] = useState<Boolean>(false);
  const pRef = useRef<HTMLParagraphElement>(null);
  return (
    <div className="flex items-center mb-2 justify-between shadow-md transition-all duration-500 shadow-black/20 rounded-xl bg-linear-to-br from-primary-light via-primary to-primary-dark py-3 px-4 ">
      <div className="">
        <p className="text-lg text-white ">{question.question}</p>
        <p
          ref={pRef}
          className={clsx(
            "text-white text-md overflow-hidden transition-all duration-500",
            {}
          )}
          style={{ height: showAnswer ? pRef?.current?.scrollHeight : 0 }}
        >
          {question.answer}
        </p>
      </div>
      <div className="flex flex-col gap-1">
        <PrimaryButton
          className="flex gap-2 items-center justify-around  px-3! py-1! bg-yellow-600!"
          onClick={() => setShowAnswer(!showAnswer)}
        >
          <FaChevronDown
            className={clsx("transition-all duration-500", {
              "rotate-180": showAnswer,
            })}
          />
          መልስ
        </PrimaryButton>
        <div className="flex gap-1">
          <ButtonRouterLink
            className="flex gap-2 items-center  px-3! py-1! bg-blue-500!"
            to={`/edit-question/${question.id}`}
          >
            አድስ
          </ButtonRouterLink>
          <PrimaryButton
            className="flex gap-2 items-center  px-3! py-1! bg-red-500!"
            onClick={() => setShowAnswer(!showAnswer)}
          >
            አጥፋ
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
};

export default QuestionItem;
