import { useCallback, useMemo, useState } from "react";
import MainUI from "../component/MainUI.tsx";
import { useFetchUserList } from "@services/userService.ts";
import { BaseOptionType } from "antd/es/select/index.js";

const Main: React.FC = () => {
  const { data = null, isFetched } = useFetchUserList();
  const [searchText, setSearchText] = useState("");
  const [selectedCompany, setSelectedCompany] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  const companyOptions: BaseOptionType[] = useMemo(() => {
    if (!data) return [];

    const uniqueCompanies = [...new Set(data.map((user) => user.company.name))];

    return uniqueCompanies.map((companyName) => ({
      value: companyName,
      label: companyName,
    }));
  }, [data]);

  const cityOptions: BaseOptionType[] = useMemo(() => {
    if (!data) return [];

    const uniqueCities = [...new Set(data.map((user) => user.address.city))];

    return uniqueCities.map((cityName) => ({
      value: cityName,
      label: cityName,
    }));
  }, [data]);

  const filteredUsers = useMemo(() => {
    if (!data) return [];

    let filteredData = data;

    if (searchText.trim()) {
      filteredData = filteredData.filter(
        (user) =>
          user.name.toLowerCase().includes(searchText.toLowerCase()) ||
          user.email.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    if (selectedCompany) {
      filteredData = filteredData.filter((user) =>
        user.company.name.toLowerCase().includes(selectedCompany.toLowerCase())
      );
    }

    if (selectedCity) {
      filteredData = filteredData.filter((user) =>
        user.address.city.toLowerCase().includes(selectedCity.toLowerCase())
      );
    }

    return filteredData;
  }, [data, searchText, selectedCity, selectedCompany]);

  const handleSearchTextChange = useCallback((value: string) => {
    setSearchText(value);
  }, []);

  const handleSelectedCompanyChange = useCallback((value: string) => {
    setSelectedCompany(value);
  }, []);

  const handleSelectedCityChange = useCallback((value: string) => {
    setSelectedCity(value);
  }, []);

  return (
    <div className="panel">
      <MainUI
        isLoading={!isFetched}
        userList={filteredUsers}
        searchText={searchText}
        selectedCompany={selectedCompany}
        selectedCity={selectedCity}
        onHandleSearchTextChange={handleSearchTextChange}
        onHandleCompanyChange={handleSelectedCompanyChange}
        onHandleCityChange={handleSelectedCityChange}
        companyOptions={companyOptions}
        cityOptions={cityOptions}
      />
    </div>
  );
};

export default Main;
