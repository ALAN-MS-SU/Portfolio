import {
  Header,
  HR,
  SocialMedia,
  Stack,
  UserSection,
  ViewProjects,
} from "@/Components/Pieces";
import { JobsSection } from "../Pieces/User/JobsSection";
export async function HomePage({Query}:{Query:string[]}) {

  return (
    <>
      <Header />
      <UserSection />
      <HR />
      <JobsSection />
      <HR/>
      <Stack />
      <HR />
      <ViewProjects Query={Query} />
      <HR />
      <SocialMedia />
    </>
  );
}
