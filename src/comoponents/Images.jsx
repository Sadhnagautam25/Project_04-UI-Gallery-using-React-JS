const Images = ({ user }) => {
  return (
    <img
      className="object-cover w-full h-full transform group-hover:scale-105 transition-all duration-700 ease-out"
      src={user.download_url}
      alt=""
    />
  );
};

export default Images;
