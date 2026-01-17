const Header = () => {
  return (
    <header className="flex w-full gap-2 p-2">
      <div className="bg-primary/20 min-w-fit rounded-xl shadow shadow-black/10">
        <img className="w-20 block" src="/logo.png" />
      </div>
      <div className="w-full flex items-center overflow-hidden rounded-xl bg-primary">
        <p className="marquee">
          <span className="text-xl text-white">
            የጃቴ መካነ ሕይወት ቅድስት ኪዳነምሕረት ካቴድራል ፍኖተ ሰማዕታት ሰንበት ት/ቤት - ጥያቄ እና መልስ
          </span>
        </p>
      </div>
    </header>
  );
};

export default Header;
