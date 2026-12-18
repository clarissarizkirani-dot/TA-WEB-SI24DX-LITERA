"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import type { Book } from "@/services/book.service";

const categories = [

]

const benefits = [

]

const covers: Record<string, string> = {
}
function BookCover({ book, compact = false }: { book: Book; compact?: boolean }) {
return (
  <Image>
    
  </Image>
)