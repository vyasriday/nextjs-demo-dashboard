"use client";

import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import path from "path";

export default function Search({ placeholder }: { placeholder: string }) {
  // this is from next and we get all the search params in a readyonly object
  const searchParams = useSearchParams();
  const pathName = usePathname();
  const { replace } = useRouter();
  function handleSearch(event: React.ChangeEvent<HTMLInputElement>) {
    //  this is browser availanle api
    const params = new URLSearchParams(searchParams);
    if (event.target.value) {
      params.set("query", event.target.value);
    } else {
      params.delete("query");
    }
    replace(`${pathName}?${params.toString()}`);
  }
  return (
    <div className="relative flex flex-1 flex-shrink-0">
      <label htmlFor="search" className="sr-only">
        Search
      </label>
      <input
        className="peer block w-full rounded-md border border-gray-200 py-[9px] pl-10 text-sm outline-2 placeholder:text-gray-500"
        placeholder={placeholder}
        onChange={handleSearch}
        value={searchParams.get("query")?.toString() || ""}
      />
      <MagnifyingGlassIcon className="absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
    </div>
  );
}
