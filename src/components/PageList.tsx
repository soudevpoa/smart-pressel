"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/services/supabaseClient";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function PageList() {
  const [pages, setPages] = useState<any[]>([]);

  useEffect(() => {
    async function fetchPages() {
      const { data, error } = await supabase.from("pages").select("*");
      if (error) console.error("Erro ao buscar páginas:", error);
      else setPages(data || []);
    }
    fetchPages();
  }, []);

  return (
    <div className="rounded-md border p-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nome</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Zero Fuga</TableHead>
            <TableHead>Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {pages.map((page) => (
            <TableRow key={page.id}>
              <TableCell className="font-medium">{page.name || "Sem nome"}</TableCell>
              <TableCell>
                <Badge variant={page.status === "publicado" ? "default" : "secondary"}>
                  {page.status}
                </Badge>
              </TableCell>
              <TableCell>{page.is_zero_fuga ? "✅ Sim" : "❌ Não"}</TableCell>
              <TableCell>Editar / Excluir</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}