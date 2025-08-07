"use client";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

const Page = () => {
  const params = useParams();
  const router = useRouter();
  const countryName = params.CountryName;
  const [country, setCountry] = useState([]);

  const fetchData = async () => {
    const response = await fetch(
      `https://restcountries.com/v3.1/name/${countryName}`
    );
    const data = await response.json();
    setCountry(data);
  };
  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div className="flex h-screen  flex-col gap-[30px]">
      <h1 className="font-semibold text-3xl">FLAGS OF THE WORLD</h1>
      <div className="flex gap-[30px] justify-around">
        <Link href="/">
          <button className="w-12 h-12 border-4 border-blue-500 rounded-full">
            BACK
          </button>
        </Link>
        <span className="font-semibold text-3xl">
          {country[0]?.name?.official}
        </span>
      </div>
      <div className="flex gap-[100px] justify-center  items-center ">
        <img src={country[0]?.flags.png}></img>
        <div
          className="flex flex-col gap-[20px] 
flex-wrap: wrap;"
        >
          <div className="font-semibold text-2xl">
            Capital:{country[0]?.capital[0]}
          </div>
          <div className="font-semibold text-2xl"> Currency:Za medkue</div>
          <div className="font-semibold text-2xl">
            {" "}
            Area:{country[0]?.area} sq km
          </div>
          <div className="font-semibold text-2xl">
            Population:{country[0]?.population}
          </div>
          <div className="font-semibold text-2xl">
            Location:{country[0]?.region}
          </div>
          <div className="font-semibold text-2xl">
            Continent:{country[0]?.continents}
          </div>
          <div className="font-semibold text-2xl">
            Map:
            <button
              className="bg-sky-600 underline"
              onClick={() => {
                router.push(country[0]?.maps.googleMaps);
              }}
            >
              SEE IN GOOGLE MAPS
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
