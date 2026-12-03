import {
  Header,
  HR,
  SocialMedia,
  Stack,
  UserSection,
  ViewProjects,
} from "@/Components/Pieces";
import { About } from "../Pieces/User/About";
export async function HomePage({Query}:{Query:string[]}) {

  return (
    <>
      <Header />
      <UserSection />
      <HR />
      <About />
      <HR/>
      <Stack />
      <HR />
      <ViewProjects Query={Query} />
      <HR />
      <SocialMedia />
    </>
  );
}
