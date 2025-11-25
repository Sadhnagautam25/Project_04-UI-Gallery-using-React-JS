import axios from "axios";
import { useEffect } from "react";
import Card from "./Card";
import Loading from "./Loading";

const PrintUsers = ({ userdata, index, setUserdata, printUserdata }) => {
  const usersFetchData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=16`
    );

    setUserdata(response.data);
  };

  useEffect(() => {
    usersFetchData();
  }, [index]);

  if (userdata.length === 0) {
    return <Loading />;
  }

  if (userdata.length > 0) {
    printUserdata = userdata.map((user, idx) => {
      return <Card user={user} idx={idx} />;
    });
  }
  return (
    <div className="pt-28 h-full w-full flex flex-wrap gap-5 justify-evenly px-10 pb-10">
      {printUserdata}
    </div>
  );
};

export default PrintUsers;
