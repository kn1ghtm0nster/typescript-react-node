import { type FC } from "react";

export type UserType = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

interface HomeProps {
  users?: UserType[];
}

const Home: FC<HomeProps> = ({ users }: HomeProps) => {
  return (
    <>
      {users?.map((user) => {
        return (
          <div
            key={user?.id}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              marginBottom: "10px",
            }}
          >
            <div>id: {user?.id}</div>
            <div>title: {user?.title}</div>
          </div>
        );
      })}
    </>
  );
};

export default Home;
