import { useNavigate } from "react-router-dom";
import Blog1 from "../../assets/images/about/blog1.png";
import { blogdata } from "./blogdata";
const Blog = () => {
  const navigate = useNavigate();
  return (
    <div className="my-10">
      <h4 className="uppercase">Blog</h4>
      <div className="flex items-center flex-wrap  gap-6 mt-6 justify-center">
        {blogdata.map((data) => (
          <div
            onClick={() => navigate(`/about/${data.id}`)}
            key={data.id}
            className="bg-[#FFF] rounded-[20px] p-3 w-[300px] cursor-pointer"
          >
            <img src={data.image} alt="" className="w-full" />
            <div
              className="mt-2  bg-[#FFF] rounded-[15px]  p-2"
              style={{ boxShadow: "0px 0px 15.947px 0px rgba(0, 0, 0, 0.10)" }}
            >
              <div
                className=" rounded-[8px] p-2 w-fit"
                style={{ background: "rgba(193, 1, 140, 0.20)" }}
              >
                <p className="small-title text-[14px]">{data.date}</p>
              </div>
              <h4 className="mt-2 small-title text-[16px]">{data.title}</h4>
              <p className="mt-2 leading-5 text-[14px]">{data.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
