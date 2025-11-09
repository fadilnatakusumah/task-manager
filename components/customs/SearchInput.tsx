"use client";

import { Search } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "../ui/input-group";

function SearchInput() {
  return (
    <InputGroup
    // className="text-black"
    >
      <InputGroupInput placeholder="Search..." />
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
      {/* <InputGroupAddon align="inline-end">12 results</InputGroupAddon> */}
    </InputGroup>
  );
}

export default SearchInput;
