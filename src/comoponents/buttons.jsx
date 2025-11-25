import LeftButton from "./LeftButton";
import RightButton from "./RightButton";
import PageNumber from "./PageNumber";

const Buttons = ({ setIndex, index, setUserdata }) => {
  const LeftBtn = () => {
    if (index > 1) {
      setIndex(index - 1);
      setUserdata([]);
    }
  };

  const RightBtn = () => {
    setIndex(index + 1);
    setUserdata([]);
  };

  return (
    <div className="flex justify-center items-center gap-6 mt-5">
      <LeftButton index={index} onClick={LeftBtn} />

      <PageNumber index={index} />

      <RightButton onClick={RightBtn} />
    </div>
  );
};

export default Buttons;
