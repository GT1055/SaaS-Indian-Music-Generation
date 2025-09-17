import blogdetail from "../../assets/images/about/blogdetail.png";
import RelatedArticles from "./relatedArticles";

const BlogDetailPage = () => {
  return (
    <div className="sm:p-4">
      <div>
        <div
          className="bg-[#FFF] rounded-[30px] p-4"
          style={{ boxShadow: "0px 0px 15.947px 0px rgba(0, 0, 0, 0.10)" }}
        >
          <h4 className="small-title text-[24px] mt-2">
            The Future of Music Creation:
          </h4>
          <p className="mt-3 mb-3">How AI is Changing the Game</p>
          <div className="relative">
            <img
              src={blogdetail}
              alt=""
              className="w-full max-h-[320px] min-h-[200px]"
            />
            <div
              className=" rounded-[8px] p-2 w-fit absolute bottom-2 left-2 !bg-white"
              style={{ background: "rgba(193, 1, 140, 0.20)" }}
            >
              <p className="small-title  flex items-center gap-1 flex-col sm:flex-row ">
                <p className="text-[#2B2B2B] text-[14px]">By Marcus Jenkins </p>
                <p className="text-[#2B2B2B] text-[14px]">September 12, 2024</p>
              </p>
            </div>
          </div>
        </div>
        <p className="mt-8 text-[16px]">
          Music has always been a form of expression, but the tools we use to
          create it have evolved significantly. With advancements in artificial
          intelligence, a new frontier in music composition is emerging—one that
          allows users to generate music from simple text descriptions.
        </p>
        {/* list  */}
        <ul className="p-8 list-disc flex flex-col gap-4">
          <li>
            <p className="text-[14px]">
              <span className="small-title text-[14px] mr-2">
                The Rise of AI in Music:
              </span>
              Discuss the history of AI in the music industry, from automated
              music recommendations to AI-generated soundtracks.
            </p>
          </li>
          <li>
            <p className="text-[14px]">
              <span className="small-title text-[14px] mr-2">
                How AI Transforms Text into Music:
              </span>
              Explain how platforms like [Your Website Name] interpret user
              input, analyzing text to generate melodies, harmonies, and
              rhythms.
            </p>
          </li>
          <li>
            <p className="text-[14px]">
              <span className="small-title text-[14px] mr-2">
                Creative Freedom for All:
              </span>
              Highlight how this technology empowers both musicians and
              non-musicians to create unique soundscapes, making music creation
              more accessible.
            </p>
          </li>
          <li>
            <p className="text-[14px]">
              <span className="small-title text-[14px] mr-2">
                Real-World Applications:
              </span>
              Explore use cases such as creating custom music for videos,
              podcasts, gaming, and personal enjoyment.
            </p>
          </li>
        </ul>
        {/* related articles  */}
        <RelatedArticles />
      </div>
    </div>
  );
};

export default BlogDetailPage;
