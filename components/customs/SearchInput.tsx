"use client";

import { TaskStatus } from "@/src/core/entities/Task";
import { Search, XIcon } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "../ui/input-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

function SearchInput({ q, status }: { q?: string; status?: TaskStatus }) {
  const router = useRouter();
  const params = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(q ?? "");

  function updateQuery(newQ: string) {
    if (newQ === "") {
      clearSearchParams();
      return;
    }
    const p = new URLSearchParams(params);
    p.set("q", newQ);
    router.push(`?${p.toString()}`);
  }

  function updateStatus(newStatus: string) {
    const p = new URLSearchParams(params);
    p.set("status", newStatus);
    router.push(`?${p.toString()}`);
  }

  function clearSearchParams() {
    const p = new URLSearchParams(params);
    p.delete("status");
    p.delete("q");
    router.push(`?${p.toString()}`);
    setSearchQuery("");
  }

  return (
    <div className="flex gap-2">
      <InputGroup>
        <InputGroupInput
          placeholder="Search..."
          value={searchQuery ?? ""}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              updateQuery(searchQuery);
            }
          }}
        />
        <InputGroupAddon>
          <Search />
        </InputGroupAddon>
        {(searchQuery || status) && (
          <InputGroupAddon
            className="cursor-pointer"
            align="inline-end"
            onClick={clearSearchParams}
          >
            <XIcon />
          </InputGroupAddon>
        )}
      </InputGroup>

      <Select
        name="status"
        value={status || ""}
        onValueChange={(e) => updateStatus(e)}
      >
        <SelectTrigger id="status-task">
          <SelectValue placeholder="Filter By Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="todo">Todo</SelectItem>
          <SelectItem value="in_progress">In Progress</SelectItem>
          <SelectItem value="done">Done</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

export default SearchInput;
