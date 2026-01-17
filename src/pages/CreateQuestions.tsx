import { useForm } from "react-hook-form";
import { PrimaryInput } from "../components/Inputs";
import { PrimaryButton } from "../components/Buttons";
import { Api } from "../config/api";
import { toast } from "react-toastify";
import { ButtonRouterLink } from "../components/Links";

type FormType = {
  question: String;
  answer: String;
};

const CreateQuestions = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormType>();

  const handleForm = async (data: FormType) => {
    const response = await Api.post("/questions/create", data);
    if (response.data.success === false) {
      toast.error(response.data.error.message);
    } else {
      toast.success("Question created successfully!");
      reset();
    }
  };

  return (
    <main className="px-5 py-4 mt-5 bg-primary/20 m-2 rounded-xl shadow-md shadow-black/20">
      <h1 className="underline text-3xl text-primary font-bold text-center">
        ጥያቄ መመዝገቢያ
      </h1>
      <form onSubmit={handleSubmit(handleForm)}>
        <label className="text-xl pl-3">ጥያቄ</label>
        <PrimaryInput
          {...register("question", { required: "እባክዎ የጥያቄውን ቦታ ይሙሉ!" })}
          placeholder="ጥያቄዎን እዚህ ጋር ያስገቡ....."
        />
        {errors.question && (
          <p className="text-red-500">{errors.question.message}</p>
        )}
        <label className="text-xl pl-3">መልስ</label>
        <PrimaryInput
          {...register("answer", { required: "እባክዎ የመልሱን ቦታ ይሙሉ!" })}
          placeholder="መልስዎን እዚህ ጋር ያስገቡ....."
        />
        {errors.answer && (
          <p className="text-red-500">{errors.answer.message}</p>
        )}
        <div className="flex justify-between">
          <PrimaryButton type="submit" className="mt-5">
            መዝግብ
          </PrimaryButton>

          <ButtonRouterLink className="mt-5 bg-green-500!" to={"/questions"}>
            ጨርስ
          </ButtonRouterLink>
        </div>
      </form>
    </main>
  );
};

export default CreateQuestions;
