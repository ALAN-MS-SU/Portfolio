"use client"
import {
  Header,
  HR,
  Contact,
  Stack,
  UserSection,
  ViewProjects,
} from "@/Components/Pieces";
import { About } from "../Pieces/User/About";
export function HomePage({Query}:{Query:string[]}) {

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
      <Contact />
    </>
  );
}
