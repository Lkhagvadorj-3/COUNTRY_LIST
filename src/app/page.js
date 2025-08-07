"use client";

import { useEffect, useState } from "react";
import { Country } from "./_components/Country";
import { notFound } from "./_components/NotFound";
import Link from "next/link";
const page = () => {
  const [countries, setCountries] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const fetchData = async () => {
    const response = await fetch(
      "https://restcountries.com/v3.1/independent?status=true",
      {
        method: "GET",
      }
    );
    const data = await response.json();
    setCountries(data);
  };

  const hadg = countries.filter((country) => {
    return country.name.official
      .toLowerCase()
      .includes(inputValue.toLowerCase());
  });
  useEffect(() => {
    fetchData();
  }, []);

  console.log(countries);
  return (
    <div>
      <div className="flex-col gap-[30px]">
        <h1 className="font-semibold text-3xl">Flags of the world</h1>
        <h2 className="font-semibold text-3xl">
          {hadg.length} countries in the world right now
        </h2>
      </div>
      <input
        value={inputValue}
        onChange={(e) => {
          setInputValue(e.target.value);
        }}
        className="h-[30px] w-[200px] bg-sky-500/100"
        placeholder="Country name..."
      />
      {console.log(inputValue)}
      <div className="w-screen flex justify-center">
        <div className="flex flex-wrap gap-5 w-[1300px]">
          {hadg.length > 0
            ? hadg.map((country, index) => {
                return (
                  <Link key={index} href={country.name.official}>
                    <Country
                      flagUrl={country.flags.png}
                      name={country.name.official}
                    />
                  </Link>
                );
              })
            : "NO COUNTRY FOUND TRY ANOTHER..."}
        </div>
      </div>
    </div>
  );
};
export default page;
