import { ColumnsType } from "antd/lib/table/interface.js";

interface GeoLongLat {
  lat: string;
  long: string;
}

interface AddressData {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: GeoLongLat;
}

interface CompanyData {
  name: string;
  catchPhrase: string;
  bs: string;
}

export interface UserData {
  id: number;
  name: string;
  username: string;
  email: string;
  address: AddressData;
  phone: string;
  website: string;
  company: CompanyData;
}

export const UserDataColumn: ColumnsType<UserData> = [
  {
    title: "Name",
    dataIndex: "name",
    key: "name",
  },
  {
    title: "Username",
    dataIndex: "username",
    key: "username",
  },
  {
    title: "Email",
    dataIndex: "email",
    key: "email",
  },
  {
    title: "Phone",
    dataIndex: "phone",
    key: "phone",
  },
  {
    title: "Website",
    dataIndex: "website",
    key: "website",
  },
  {
    title: "Address",
    dataIndex: "address",
    key: "address",
    render: (address) =>
      `${address.street}, ${address.suite}, ${address.city}, ${address.zipcode}`,
  },
  {
    title: "Company",
    dataIndex: "company",
    key: "company",
    render: (company) => company.name,
  },
] as const;
