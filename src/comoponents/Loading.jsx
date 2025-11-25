const Loading = () => {
  return (
    <div className="h-screen w-full flex flex-col justify-center items-center gap-3">
      <div className="h-5 w-5 border-4 border-black/40 border-t-black rounded-full animate-spin"></div>

      <p className="text-black text-xl animate-pulse tracking-wide">
        Loading...
      </p>
    </div>
  );
};

export default Loading;
