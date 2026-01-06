import "./propertyList.css";
import hotels from "../../assets/hotels.jpg";
import appartments from "../../assets/appartments.jpg";
import resorts from "../../assets/resorts.jpg";
import villas from "../../assets/villas.jpeg";
import cabins from "../../assets/cabins.jpeg";
import useFetch from "../../hooks/useFetch";

const propertyList = () => {
  // use hook useFetch.js
  const { data, loading, error } = useFetch(`hotels/countByType`);
  const images = [hotels, appartments, resorts, villas, cabins];

  return (
    <div className="pList">
      {loading ? (
        "loading"
      ) : (
        <>
          {data &&
            images.map((img, i) => (
              <div className="pListItem" key={i}>
                <img src={img} alt="" className="pListImg" />
                <div className="pListTitles">
                  <h1>{data[i]?.type}</h1>
                  <h2>
                    {data[i]?.count} {data[i]?.type}
                  </h2>
                </div>
              </div>
            ))}
        </>
      )}
    </div>
  );
};

export default propertyList;
