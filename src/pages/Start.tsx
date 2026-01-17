import { ButtonRouterLink } from "../components/Links";

const Start = () => {
  return (
    <main className="flex-1 w-full flex justify-center items-center">
      <ButtonRouterLink to={"/questions"}>ለመጀመር ይህን ይጫኑ</ButtonRouterLink>
    </main>
  );
};

export default Start;
