'use client'
import { usePathname, useSearchParams } from "next/navigation";
import { Input } from "../ui/input";
import { useRouter } from "next/navigation";
import { useState, Suspense } from "react";
import { useDebouncedCallback } from 'use-debounce'

function NavSearchContent() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();
  const [search, setSearch] = useState(searchParams.get("search") || "");


  const handleSearch = useDebouncedCallback((value: string) => {
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set("search", value);
    } else {
      params.delete("search");
    }
    replace(`${pathname}?${params.toString()}`);
  }, 500)

  return (
    <div>
      <Input
        type="search"
        placeholder="find a property"
        className="max-w-xs dark:bg-muted"
        onChange={(e) => { handleSearch(e.target.value); setSearch(e.target.value) }}
        value={search}
      />
    </div>
  );
}

export default function NavSearch() {
  return (
    <Suspense fallback={<div>Loading search...</div>}>
      <NavSearchContent />
    </Suspense>
  )
}