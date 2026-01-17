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
import type { Pagination } from "../models/Pagination";
import { ButtonRouterLink } from "../components/Links";

const Questions = () => {
  const [search, setSearch] = useState<String>("");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [pagination, setPagination] = useState<Pagination>({
    currentPage: 0,
    totalPages: 0,
    totalItems: 0,
    limit: 0,
  });
  const searchQuestion = async ({
    search,
    page,
  }: {
    search: String;
    page?: Number;
  }) => {
    try {
      const response = await Api.get(
        `/questions/search/${search}?page=${page}`
      );
      setQuestions(response.data.data);
      setPagination(response.data.pagination);
    } catch (error) {
      if (error instanceof AxiosError) {
        if (error.status == 404) {
          toast.error(error.response?.data.error.message);
        }
      }
    }
  };
  const getQuestions = async (page?: Number) => {
    const response = await Api.get(`/questions?page=${page}`);
    setQuestions(response.data.data);
    setPagination(response.data.pagination);
  };
  const deleteQuestion = async (id: Number) => {};
  useEffect(() => {
    getQuestions();
  }, []);

  return (
    <main className="px-2 flex-1 flex flex-col gap-4 overflow-hidden py-4">
      <div className="flex justify-between items-center px-2">
        <h1 className="underline text-3xl flex-1 text-primary font-bold">
          ጥያቄዎች
        </h1>
        <ButtonRouterLink className="bg-green-600!" to={"/create-questions"}>
          ጥያቄ አስገባ
        </ButtonRouterLink>
      </div>
      <div className="flex gap-2 flex-1">
        <PrimaryInput
          onChange={(e) => {
            setSearch(e.target.value);
          }}
          placeholder="ጥያቄ ይፈልጉ"
        />
        <PrimaryButton onClick={() => searchQuestion({ search: search })}>
          <FaSearch />
        </PrimaryButton>
      </div>
      <div className="overflow-y-scroll flex-12/12 overflow-hidden">
        {questions.map((question) => {
          return <QuestionItem question={question} />;
        })}
      </div>
      <ReactPaginate
        breakLabel="..."
        containerClassName="flex gap-2 items-center"
        nextLabel={
          <div className="bg-yellow-600 max-w-fit p-2 rounded-md">
            <FaChevronRight className="text-white" />
          </div>
        }
        pageLinkClassName="px-2 py-1 border border-primary rounded-md text-primary"
        activeLinkClassName="bg-primary text-white"
        onPageChange={(e) => {
          if (search != "") {
            searchQuestion({ search: search, page: e.selected + 1 });
          } else {
            getQuestions(e.selected + 1);
          }
        }}
        pageRangeDisplayed={5}
        pageCount={pagination.totalPages}
        previousLabel={
          <div className="bg-yellow-600 max-w-fit p-2 rounded-md">
            <FaChevronLeft className="text-white" />
          </div>
        }
        renderOnZeroPageCount={null}
      />
    </main>
  );
};

export default Questions;
