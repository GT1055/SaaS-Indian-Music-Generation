import { Pagination } from "antd";
import PlayListSection from "./playListSection";
const Songs = () => {
  return (
    <div>
      <div>
        <div className="px-4 flex items-end justify-end mb-2">
          {/* dummy paginated content button */}
          <>
            <Pagination
              total={56}
              showTotal={(total, range) =>
                `Showing ${range[0]}-${range[1]} of ${total} `
              }
              defaultPageSize={20}
              defaultCurrent={false}
              showQuickJumper={false}
            />
          </>
        </div>
        <div className=" ">
          {/* <PlayListSection likebtn /> */}
          <PlayListSection likebtn />
        </div>
      </div>
    </div>
  );
};

export default Songs;
