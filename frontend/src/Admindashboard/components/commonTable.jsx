/* eslint-disable react/prop-types */
import { Table } from "antd";

const CommonTable = ({ columns, data }) => {
  return (
    <div
      style={{ boxShadow: "0px 0px 17.657px 0px rgba(0, 0, 0, 0.10)" }}
      className="bg-[#FFF] rounded-[20px]  admin-table"
    >
      <Table columns={columns} dataSource={data} />
    </div>
  );
};
export default CommonTable;
