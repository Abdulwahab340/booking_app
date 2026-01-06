import "./featured.css";
import waterfall from "../../assets/waterfall.jpeg";
import building from "../../assets/building.jpeg";
import pound from "../../assets/pound.jpg";
import useFetch from "../../hooks/useFetch";
// import cors from "cors";

const Featured = () => {


  // :::is ma hooks kanuse kia ha useFetch.js ka::::
  const { data, loading, error } = useFetch(
    `hotels/countByCity?cities=berlin,madrid,landon`
  );

  return (
    <div className="featured">
      {loading ? (
        "Loading Please Wait"
      ) : (
        <>
          <div className="featuredItem">
            <img src={waterfall} alt="" className="featuredImg" />
            <div className="featuredTitles">
              <h1>Berlin</h1>
              <h2>{data[0]} properties</h2>
            </div>
          </div>

          <div className="featuredItem">
            <img src={building} alt="" className="featuredImg" />
            <div className="featuredTitles">
              <h1>Madrid</h1>
              <h2>{data[1]} properties</h2>
            </div>
          </div>

          <div className="featuredItem">
            <img src={pound} alt="" className="featuredImg" />
            <div className="featuredTitles">
              <h1>Landon</h1>
              <h2>{data[2]} properties</h2>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Featured;
