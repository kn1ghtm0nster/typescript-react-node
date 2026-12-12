import { type FC } from "react";

interface HomeProps {
  label: string;
}

const Home: FC<HomeProps> = ({ label }: HomeProps) => {
  return <div>{label}</div>;
};

export default Home;
