import SongDescription from "../components/create/songDescription";
import SongList from "../components/create/songList";

const Create = () => {
  return (
    <div>
      <div className="flex justify-between gap-4 create-sec lg:flex-row flex-col">
        <SongDescription />

        <SongList />
      </div>
    </div>
  );
};

export default Create;
